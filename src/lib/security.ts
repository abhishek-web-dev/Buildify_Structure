
export const sanitizeInput = (input: string, maxLength: number = 1000): string => {
  return input
    .trim()
    .replace(/[<>]/g, "")
    .slice(0, maxLength);
};

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone: string): boolean => {
  const phoneRegex = /^[\d\s+()-]+$/;
  return phoneRegex.test(phone) && phone.replace(/\D/g, "").length >= 10;
};

export const detectSpam = (text: string): boolean => {
  const spamKeywords = [
    "viagra", "casino", "lottery", "prize", 
    "click here", "buy now", "free money"
  ];
  const lowerText = text.toLowerCase();
  return spamKeywords.some(keyword => lowerText.includes(keyword));
};

export class RateLimiter {
  private store = new Map<string, { count: number; timestamp: number }>();
  private limit: number;
  private windowMs: number;

  constructor(limit: number = 5, windowMinutes: number = 60) {
    this.limit = limit;
    this.windowMs = windowMinutes * 60 * 1000;
  }

  check(identifier: string): boolean {
    const now = Date.now();
    const record = this.store.get(identifier);

    if (!record) {
      this.store.set(identifier, { count: 1, timestamp: now });
      return true;
    }

    if (now - record.timestamp > this.windowMs) {
      this.store.set(identifier, { count: 1, timestamp: now });
      return true;
    }

    if (record.count >= this.limit) {
      return false;
    }

    record.count++;
    return true;
  }

  cleanup(): void {
    const now = Date.now();
    for (const [key, value] of this.store.entries()) {
      if (now - value.timestamp > this.windowMs) {
        this.store.delete(key);
      }
    }
  }
}
