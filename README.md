
# Structure Buildify Website

A professional, secure, and modern Next.js website for Structure Buildify - a comprehensive real estate and construction services company.

## Features

- **Modern Tech Stack**: Built with Next.js 15.2, TypeScript, Tailwind CSS, and Shadcn/UI
- **Comprehensive Services**: Architecture Design, Structural Construction, Interior Design, Solar Management, Property Management
- **Security First**: 
  - Secure HTTP headers (HSTS, X-Content-Type-Options, etc.)
  - Input sanitization and validation
  - Rate limiting on contact form
  - Spam detection
  - CSRF protection
- **Responsive Design**: Mobile-first approach, fully responsive across all devices
- **SEO Optimized**: Proper meta tags, semantic HTML, optimized page titles
- **Contact Form**: Secure backend API with comprehensive validation
- **Fast Performance**: Optimized images, lazy loading, efficient code splitting

## Pages

1. **Home** (`/`) - Landing page with service overview
2. **About Us** (`/about`) - Company story and founder information
3. **Services** (`/services`) - Complete services overview
4. **Contact** (`/contact`) - Contact form and company information
5. **Service Pages**:
   - Architecture Design (`/services/architecture-design`)
   - Structural Construction (`/services/structural-construction`)
   - Interior Design (`/services/interior-design`)
   - Solar Management (`/services/solar-management`)
   - Property Management (`/services/property-management`)

## Company Information

- **Founder**: Ravi Pathak
- **Phone**: +91 87562 93808
- **Email**: structurebuildify@gmail.com
- **Location**: Jhansi, Uttar Pradesh
- **Partnership**: Sewa Mitra (275+ specialized services)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

### Build

```bash
npm run build
```

### Production

```bash
npm start
```

## Security Features

### Contact Form Protection
- Rate limiting (5 requests per hour per IP)
- Email validation
- Input sanitization
- Spam detection
- Length validation
- XSS protection

### HTTP Security Headers
- Strict-Transport-Security
- X-Content-Type-Options
- X-DNS-Prefetch-Control
- Referrer-Policy
- Permissions-Policy

## Tech Stack

- **Framework**: Next.js 15.2 (Pages Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v3
- **UI Components**: Shadcn/UI
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod
- **Animations**: Framer Motion

## Project Structure

```
src/
├── components/        # Reusable UI components
│   ├── ui/           # Shadcn/UI components
│   ├── Header.tsx    # Global header
│   └── Footer.tsx    # Global footer
├── contexts/         # React contexts
├── hooks/            # Custom React hooks
├── lib/              # Utility functions
│   ├── utils.ts      # General utilities
│   └── security.ts   # Security utilities
├── pages/            # Next.js pages
│   ├── api/          # API routes
│   ├── services/     # Service pages
│   ├── index.tsx     # Home page
│   ├── about.tsx     # About page
│   ├── services.tsx  # Services overview
│   └── contact.tsx   # Contact page
└── styles/           # Global styles
```

## License

© 2025 Structure Buildify. All rights reserved.

## Support

For issues or questions, contact: structurebuildify@gmail.com.
