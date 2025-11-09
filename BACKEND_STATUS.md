# GrowPath Digital Backend Status & Setup Guide

## 🎯 Quick Start

Run the backend health check with:

```bash
npm run backend-check
```

Or directly:

```bash
npx tsx scripts/backend-status.ts
```

## 📊 Current Backend Status

### ✅ What's Working

1. **Sanity CMS Connection**
   - Project ID: `wv4v16q4`
   - Dataset: `production`
   - API Token: Configured
   - Status: Connected, dataset is empty (needs content)

2. **API Routes (All Functional)**
   - `/api/sanity-status` - CMS diagnostics
   - `/api/contact` - Contact form handler
   - `/api/lead-simulator` - Lead generation calculator
   - `/api/vat-assessment` - VAT risk calculator
   - `/api/ai-roi` - AI ROI calculator
   - `/api/generate-report` - PDF report generation

3. **Environment Configuration**
   - Deployment environment detection working
   - Local development setup functional

### ⚠️ What Needs Configuration

#### 1. Email Service (SMTP)

**Current Status:** Not configured  
**Impact:** Contact form submissions won't send emails

**Required Environment Variables:**

```bash
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your-username
SMTP_PASS=your-password
MAIL_TO=nick@growpathdigital.com
MAIL_FROM=GrowPath Website <noreply@growpathdigital.com>
```

**Recommended Providers:**

- **Gmail SMTP** (free, easy setup)
  - Host: `smtp.gmail.com`
  - Port: `587`
  - Requires App Password (not your regular password)
  
- **SendGrid** (free tier: 100 emails/day)
  - Host: `smtp.sendgrid.net`
  - Port: `587`
  - User: `apikey`
  - Pass: Your SendGrid API key

- **Mailgun** (free tier: 5,000 emails/month)
  - Host: `smtp.mailgun.org`
  - Port: `587`

- **Amazon SES** (production recommended)
  - Most cost-effective for high volume

**Setup Instructions:**

1. Add credentials to `.env.local`:
   ```bash
   cp .env.local.example .env.local
   # Edit .env.local with your SMTP credentials
   ```

2. Test email sending:
   ```bash
   npm run backend-check
   ```
   
3. Check your inbox at `nick@growpathdigital.com` for test email

#### 2. Sanity CMS Content

**Current Status:** Connected but empty dataset  
**Impact:** Blog posts, case studies, services won't display

**Setup Instructions:**

1. Start Sanity Studio:
   ```bash
   cd growpath-digital
   npm install
   npm run dev
   ```

2. Open Studio at: http://localhost:3333

3. Create content:
   - **Posts** - Blog articles
   - **Services** - Service offerings
   - **Case Studies** - Client success stories
   - **Resources** - Downloadable resources

4. Publish content and it will appear on the frontend

#### 3. Database (Optional)

**Current Status:** Not configured in frontend (backend NestJS has it)  
**Impact:** Frontend doesn't need database currently

**When You Need It:**
- User authentication
- Form data persistence
- Analytics tracking
- User dashboards

**Setup (if needed):**

```bash
# Add to .env.local
DATABASE_URL="postgresql://user:pass@host:5432/dbname"
```

The backend service (`growpath-backend`) already has database configured with Supabase.

## 🏗️ Architecture Overview

### Frontend (Next.js - Port 3000)
```
growpath-frontend/
├── src/app/api/          # API routes (serverless functions)
│   ├── contact/          # Contact form handler
│   ├── lead-simulator/   # Lead calculator
│   ├── vat-assessment/   # VAT risk tool
│   ├── ai-roi/           # ROI calculator
│   └── sanity-status/    # CMS diagnostics
├── src/lib/
│   └── sanity.ts         # Sanity client configuration
└── scripts/
    └── backend-status.ts # Health check script
```

### Backend (NestJS - Port varies)
```
growpath-backend/backend/
├── src/
│   ├── prisma.service.ts    # Database ORM
│   ├── lead.controller.ts   # Lead management
│   └── hubspot.controller.ts # CRM integration
└── prisma/
    └── schema.prisma        # Database schema
```

### CMS (Sanity Studio - Port 3333)
```
growpath-digital/
└── schemas/
    ├── post.ts          # Blog schema
    ├── service.ts       # Services schema
    ├── caseStudy.ts     # Case studies schema
    └── resource.ts      # Resources schema
```

## 🔧 Complete Setup Checklist

- [x] Install dependencies (`npm install`)
- [x] Configure Sanity CMS credentials
- [ ] Add SMTP email credentials
- [ ] Create content in Sanity Studio
- [ ] Test contact form email delivery
- [ ] Deploy environment variables to Vercel/production

## 🚀 Deployment Readiness

### For Fully Functional Backend, You Need:

1. **Content Management** ✅
   - Sanity CMS connected
   - Need to add content (posts, services, case studies)

2. **Email Delivery** ⚠️
   - SMTP credentials required
   - Test email to `nick@growpathdigital.com`

3. **API Functionality** ✅
   - All calculator APIs working
   - Form validation working
   - PDF generation working

4. **Performance** ✅
   - No runtime errors
   - All routes respond correctly

## 📧 Email Testing

After configuring SMTP, test the entire flow:

```bash
# 1. Run health check (sends test email)
npm run backend-check

# 2. Test contact form manually
curl -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "message": "Test message"
  }'

# 3. Check nick@growpathdigital.com inbox
```

## 🔐 Environment Variables Reference

### Required (Currently Set)
```bash
NEXT_PUBLIC_SANITY_PROJECT_ID=wv4v16q4
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=sk14EtVh... (redacted)
```

### Optional (Not Set - Add if needed)
```bash
# Email Service
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
MAIL_TO=nick@growpathdigital.com
MAIL_FROM=GrowPath Digital <noreply@growpathdigital.com>

# Alternative: Resend API (simpler)
RESEND_API_KEY=re_...

# Database (if needed in frontend)
DATABASE_URL=postgresql://...

# Production
NEXT_PUBLIC_BASE_URL=https://growpathdigital.com
NODE_ENV=production
```

## 🧪 Testing Commands

```bash
# Full backend health check
npm run backend-check

# Check specific API route
curl http://localhost:3000/api/sanity-status

# Test lead simulator
curl -X POST http://localhost:3000/api/lead-simulator \
  -H "Content-Type: application/json" \
  -d @test-data/lead-sample.json

# Run frontend dev server
npm run dev

# Build for production
npm run build
```

## 🎯 Next Steps

### Immediate (Required for Production)

1. **Add SMTP Credentials**
   ```bash
   # Edit .env.local
   vim .env.local
   # Add SMTP_* variables
   ```

2. **Create Sanity Content**
   ```bash
   cd growpath-digital
   npm run dev
   # Create at least 3 posts, 5 services, 2 case studies
   ```

3. **Test Email Delivery**
   ```bash
   npm run backend-check
   # Verify email arrives at nick@growpathdigital.com
   ```

### Optional (Enhancements)

1. **Set up Resend** (easier than SMTP)
   - Sign up at resend.com
   - Get API key
   - Add `RESEND_API_KEY` to .env.local
   - Update contact route to use Resend SDK

2. **Add Analytics**
   - Google Analytics
   - Vercel Analytics
   - PostHog for product analytics

3. **Set up Database in Frontend** (if needed)
   - Add Prisma to frontend
   - Configure DATABASE_URL
   - Create schema for user data

## 🐛 Troubleshooting

### "Server not reachable" Error

```bash
# Make sure dev server is running
npm run dev

# Then run health check in new terminal
npm run backend-check
```

### "Sanity connection failed"

```bash
# Verify credentials
echo $NEXT_PUBLIC_SANITY_PROJECT_ID
echo $NEXT_PUBLIC_SANITY_DATASET

# Test manually
curl http://localhost:3000/api/sanity-status
```

### "Email sending failed"

```bash
# Check SMTP credentials are set
env | grep SMTP

# Test SMTP connection manually
telnet smtp.gmail.com 587
```

### API Routes Return 500

```bash
# Check server logs
npm run dev
# Look for error messages

# Test specific route
curl -v http://localhost:3000/api/contact
```

## 📚 Additional Resources

- [Next.js API Routes](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)
- [Sanity Documentation](https://www.sanity.io/docs)
- [Nodemailer SMTP Guide](https://nodemailer.com/smtp/)
- [Vercel Environment Variables](https://vercel.com/docs/environment-variables)

---

**Last Updated:** 2025-11-09  
**Script Version:** 1.0.0  
**Maintainer:** GrowPath Digital Team
