import type { NextApiRequest, NextApiResponse } from "next";

type ContactData = {
  name: string;
  email?: string;
  phone?: string;
  subject?: string;
  projectType?: string;
  message: string;
};

type ResponseData = {
  success?: boolean;
  message: string;
  timestamp?: string;
};

const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const sanitizeInput = (input: string): string => {
  return input
    .trim()
    .replace(/[<>]/g, "")
    .slice(0, 1000);
};

const rateLimitStore = new Map<string, { count: number; timestamp: number }>();

const checkRateLimit = (ip: string): boolean => {
  const now = Date.now();
  const limit = 5;
  const windowMs = 60 * 60 * 1000;

  const record = rateLimitStore.get(ip);

  if (!record) {
    rateLimitStore.set(ip, { count: 1, timestamp: now });
    return true;
  }

  if (now - record.timestamp > windowMs) {
    rateLimitStore.set(ip, { count: 1, timestamp: now });
    return true;
  }

  if (record.count >= limit) {
    return false;
  }

  record.count++;
  return true;
};

const detectSpam = (data: ContactData): boolean => {
  const spamKeywords = ["viagra", "casino", "lottery", "prize", "click here", "buy now"];
  const combinedText = `${data.name} ${data.email ?? ""} ${data.phone ?? ""} ${data.subject ?? ""} ${data.projectType ?? ""} ${data.message}`.toLowerCase();

  return spamKeywords.some((keyword) => combinedText.includes(keyword));
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseData>,
) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const clientIp =
    (req.headers["x-forwarded-for"] as string)?.split(",")[0] ||
    req.socket.remoteAddress ||
    "unknown";

  if (!checkRateLimit(clientIp)) {
    return res.status(429).json({
      message: "Too many requests. Please try again later.",
    });
  }

  try {
    const { name, email, phone, subject, projectType, message } =
      req.body as ContactData;

    if (!name || !message) {
      return res.status(400).json({
        message: "Please fill in all required fields",
      });
    }

    if (!email && !phone) {
      return res.status(400).json({
        message: "Please provide at least an email address or phone number",
      });
    }

    if (email && !validateEmail(email)) {
      return res.status(400).json({
        message: "Please provide a valid email address",
      });
    }

    if (name.length < 2 || name.length > 100) {
      return res.status(400).json({
        message: "Name must be between 2 and 100 characters",
      });
    }

    if (message.length < 10 || message.length > 2000) {
      return res.status(400).json({
        message: "Message must be between 10 and 2000 characters",
      });
    }

    const sanitizedSubject = sanitizeInput(subject || projectType || "Website Inquiry");

    const sanitizedData: ContactData = {
      name: sanitizeInput(name),
      email: email ? sanitizeInput(email) : undefined,
      phone: phone ? sanitizeInput(phone) : undefined,
      subject: sanitizedSubject,
      projectType: projectType ? sanitizeInput(projectType) : undefined,
      message: sanitizeInput(message),
    };

    if (detectSpam(sanitizedData)) {
      return res.status(400).json({
        message: "Your message appears to contain spam content",
      });
    }

    console.log("Contact Form Submission:", {
      ...sanitizedData,
      ip: clientIp,
      timestamp: new Date().toISOString(),
    });

    return res.status(200).json({
      success: true,
      message: "Thank you for your message! We'll get back to you within 24 hours.",
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Contact form error:", error);
    return res.status(500).json({
      message: "An error occurred. Please try again later.",
    });
  }
}
