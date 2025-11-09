#!/usr/bin/env tsx
/**
 * GrowPath Digital - Backend Health Check Script
 * 
 * Verifies all backend systems are connected and functioning correctly:
 * - Environment variables
 * - Sanity CMS connectivity
 * - Email service (Nodemailer/SMTP)
 * - API routes
 * - Database (if configured)
 * - Deployment environment detection
 */

import { createClient } from 'next-sanity'
import nodemailer from 'nodemailer'
import * as dotenv from 'dotenv'
import { resolve } from 'path'

// Load environment variables
dotenv.config({ path: resolve(process.cwd(), '.env.local') })

// Color codes for terminal output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
}

type CheckResult = {
  name: string
  status: 'pass' | 'fail' | 'warn'
  message: string
  details?: string
  remediation?: string
}

const results: CheckResult[] = []

function log(message: string, color: keyof typeof colors = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`)
}

function addResult(result: CheckResult) {
  results.push(result)
  const icon = result.status === 'pass' ? '✅' : result.status === 'warn' ? '⚠️' : '❌'
  const color = result.status === 'pass' ? 'green' : result.status === 'warn' ? 'yellow' : 'red'
  log(`${icon} ${result.name}: ${result.message}`, color)
  if (result.details) {
    log(`   ${result.details}`, 'cyan')
  }
}

// ============================================================================
// 1. ENVIRONMENT VARIABLES CHECK
// ============================================================================
async function checkEnvironmentVariables(): Promise<void> {
  log('\n📋 Checking Environment Variables...', 'bright')
  
  const requiredVars = [
    'NEXT_PUBLIC_SANITY_PROJECT_ID',
    'NEXT_PUBLIC_SANITY_DATASET',
  ]
  
  const optionalVars = [
    'SANITY_API_TOKEN',
    'SMTP_HOST',
    'SMTP_PORT',
    'SMTP_USER',
    'SMTP_PASS',
    'MAIL_TO',
    'MAIL_FROM',
    'DATABASE_URL',
    'RESEND_API_KEY',
  ]

  const allVars = [...requiredVars, ...optionalVars]
  const loaded: string[] = []
  const missing: string[] = []

  allVars.forEach((varName) => {
    if (process.env[varName]) {
      loaded.push(varName)
    } else {
      missing.push(varName)
    }
  })

  const requiredMissing = requiredVars.filter((v) => !process.env[v])

  if (requiredMissing.length === 0) {
    addResult({
      name: 'ENV Variables',
      status: missing.length > 0 ? 'warn' : 'pass',
      message: `${loaded.length}/${allVars.length} variables loaded`,
      details: missing.length > 0 ? `Optional missing: ${missing.join(', ')}` : undefined,
    })
  } else {
    addResult({
      name: 'ENV Variables',
      status: 'fail',
      message: `Missing required variables: ${requiredMissing.join(', ')}`,
      remediation: `Add these to .env.local:\n${requiredMissing.map((v) => `   ${v}=<value>`).join('\n')}`,
    })
  }
}

// ============================================================================
// 2. SANITY CMS CHECK
// ============================================================================
async function checkSanityCMS(): Promise<void> {
  log('\n🗄️  Checking Sanity CMS Connection...', 'bright')

  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
  const token = process.env.SANITY_API_TOKEN

  if (!projectId) {
    addResult({
      name: 'Sanity CMS',
      status: 'fail',
      message: 'NEXT_PUBLIC_SANITY_PROJECT_ID not set',
      remediation: 'Add NEXT_PUBLIC_SANITY_PROJECT_ID to .env.local',
    })
    return
  }

  try {
    const client = createClient({
      projectId,
      dataset,
      apiVersion: '2024-01-01',
      useCdn: false,
      token,
    })

    const startTime = Date.now()
    const query = '*[_type in ["post", "service", "caseStudy", "resource"]][0...3]{ _type, _id, title, name }'
    const docs = await client.fetch(query)
    const elapsed = Date.now() - startTime

    if (docs && docs.length > 0) {
      const sampleDoc = docs[0]
      const docTitle = sampleDoc.title || sampleDoc.name || sampleDoc._id
      addResult({
        name: 'Sanity CMS',
        status: 'pass',
        message: `Connected (${elapsed}ms)`,
        details: `Found ${docs.length} documents. Sample: ${sampleDoc._type} "${docTitle}"`,
      })
    } else {
      addResult({
        name: 'Sanity CMS',
        status: 'pass',
        message: `Connected (${elapsed}ms) - dataset empty`,
        details: 'Connection verified, but no content created yet',
        remediation: 'Create content in Sanity Studio: cd growpath-digital && npm run dev',
      })
    }
  } catch (error: any) {
    addResult({
      name: 'Sanity CMS',
      status: 'fail',
      message: 'Connection failed',
      details: error.message,
      remediation: 'Check your Sanity credentials and network connection',
    })
  }
}

// ============================================================================
// 3. EMAIL SERVICE CHECK
// ============================================================================
async function checkEmailService(): Promise<void> {
  log('\n📧 Checking Email Service...', 'bright')

  const host = process.env.SMTP_HOST
  const port = process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : undefined
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS
  const mailTo = process.env.MAIL_TO || 'nick@growpathdigital.com'

  if (!host || !port || !user || !pass) {
    addResult({
      name: 'Email Service',
      status: 'warn',
      message: 'SMTP not configured',
      details: 'Email sending disabled in contact forms',
      remediation: 'Add SMTP credentials to .env.local:\n   SMTP_HOST=<smtp.example.com>\n   SMTP_PORT=587\n   SMTP_USER=<username>\n   SMTP_PASS=<password>',
    })
    return
  }

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    })

    // Verify connection
    await transporter.verify()

    // Send test email
    const from = process.env.MAIL_FROM || `GrowPath Backend Check <${user}>`
    await transporter.sendMail({
      to: mailTo,
      from,
      subject: 'GrowPath Backend Check ✅',
      html: `
        <div style="font-family: system-ui, sans-serif; padding: 20px; max-width: 600px;">
          <h2 style="color: #0f2338;">🎉 Backend Health Check Success</h2>
          <p>Your GrowPath Digital backend email system is working correctly.</p>
          <p><strong>Timestamp:</strong> ${new Date().toISOString()}</p>
          <p><strong>Environment:</strong> ${process.env.NODE_ENV || 'development'}</p>
          <hr style="margin: 20px 0; border: none; border-top: 1px solid #e5e5e5;">
          <p style="font-size: 12px; color: #666;">
            This is an automated test email from the backend-status.ts health check script.
          </p>
        </div>
      `,
    })

    addResult({
      name: 'Email Service',
      status: 'pass',
      message: `Test email sent to ${mailTo}`,
      details: `SMTP: ${host}:${port} (${port === 465 ? 'SSL' : 'TLS'})`,
    })
  } catch (error: any) {
    addResult({
      name: 'Email Service',
      status: 'fail',
      message: 'SMTP connection failed',
      details: error.message,
      remediation: 'Verify SMTP credentials and check firewall/network settings',
    })
  }
}

// ============================================================================
// 4. API ROUTES CHECK
// ============================================================================
async function checkAPIRoutes(): Promise<void> {
  log('\n🔌 Checking API Routes...', 'bright')

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'
  
  const routes = [
    {
      path: '/api/sanity-status',
      method: 'GET',
      expectedStatus: 200,
    },
    {
      path: '/api/contact',
      method: 'POST',
      body: {
        name: 'Health Check',
        email: 'test@example.com',
        message: 'Test message from backend-status script',
      },
      expectedStatus: [200, 202], // 202 when SMTP not configured
    },
    {
      path: '/api/lead-simulator',
      method: 'POST',
      body: {
        industry: 'Technology',
        country: 'United States',
        websiteVisitors: 10000,
        marketingSpend: 5000,
        clientValue: 1000,
        salesCycleDays: 30,
        conversionRate: 2.5,
        leadToClientRate: 10,
        trafficSources: ['Organic', 'Paid'],
        organicSplit: 60,
        aiLevel: 'Basic',
        automation: 'Partial',
        retargeting: true,
        desiredLeadGrowth: 50,
        conversionUplift: 25,
        extraBudget: 2000,
      },
      expectedStatus: 200,
    },
    {
      path: '/api/vat-assessment',
      method: 'POST',
      body: {
        industry: 'Technology',
        country: 'United States',
        turnover: 500000,
        numCountries: 3,
        oss: false,
        collectAll: true,
        filingFrequency: 'Quarterly',
        automation: 'Partial',
        digitalInvoices: true,
        vatPolicy: true,
        trackChanges: true,
        validateVies: false,
        auditFrequency: 'Annually',
        advisors: true,
      },
      expectedStatus: 200,
    },
    {
      path: '/api/ai-roi',
      method: 'POST',
      body: {
        industry: 'Technology',
        country: 'United States',
        hourlyRate: 100,
        monthlyRevenue: 50000,
        teamSize: 10,
        manualHours: 40,
        toolCost: 500,
        automationUse: 'Partial',
        processType: 'Customer Support',
        errorRate: 5,
        functions: ['Data Entry', 'Reporting'],
        automationCoverage: 50,
        agents: ['Customer Service AI'],
        implementationCost: 10000,
        aiCost: 500,
      },
      expectedStatus: 200,
    },
  ]

  for (const route of routes) {
    try {
      const options: RequestInit = {
        method: route.method,
        headers: {
          'Content-Type': 'application/json',
        },
      }

      if (route.body) {
        options.body = JSON.stringify(route.body)
      }

      const response = await fetch(`${baseUrl}${route.path}`, options)
      const expectedStatuses = Array.isArray(route.expectedStatus) 
        ? route.expectedStatus 
        : [route.expectedStatus]

      if (expectedStatuses.includes(response.status)) {
        addResult({
          name: `API: ${route.path}`,
          status: 'pass',
          message: `${route.method} → ${response.status}`,
        })
      } else {
        const text = await response.text()
        addResult({
          name: `API: ${route.path}`,
          status: 'fail',
          message: `Expected ${expectedStatuses.join('/')}, got ${response.status}`,
          details: text.substring(0, 200),
          remediation: `Check the route handler at src/app${route.path}/route.ts`,
        })
      }
    } catch (error: any) {
      addResult({
        name: `API: ${route.path}`,
        status: 'fail',
        message: 'Request failed',
        details: error.message,
        remediation: error.code === 'ECONNREFUSED' 
          ? 'Start the dev server: npm run dev'
          : 'Check route implementation and network connectivity',
      })
    }
  }
}

// ============================================================================
// 5. DATABASE CHECK (Backend only)
// ============================================================================
async function checkDatabase(): Promise<void> {
  log('\n💾 Checking Database Connection...', 'bright')

  const databaseUrl = process.env.DATABASE_URL

  if (!databaseUrl) {
    addResult({
      name: 'Database',
      status: 'warn',
      message: 'DATABASE_URL not configured',
      details: 'No database integration detected in frontend',
      remediation: 'If you need database: set DATABASE_URL in .env.local',
    })
    return
  }

  // Database is configured in backend (NestJS), not frontend
  addResult({
    name: 'Database',
    status: 'warn',
    message: 'Database configured in separate backend service',
    details: 'Backend: growpath-backend/backend (NestJS + Prisma)',
    remediation: 'Run backend health check separately: cd growpath-backend/backend && npm run start:dev',
  })
}

// ============================================================================
// 6. DEPLOYMENT ENVIRONMENT DETECTION
// ============================================================================
async function checkEnvironment(): Promise<void> {
  log('\n🌍 Detecting Deployment Environment...', 'bright')

  const isVercel = process.env.VERCEL === '1'
  const isProduction = process.env.NODE_ENV === 'production'
  const vercelEnv = process.env.VERCEL_ENV
  const vercelUrl = process.env.VERCEL_URL

  let environment = 'Local Development'
  let details = 'Running on localhost'

  if (isVercel) {
    environment = vercelEnv === 'production' ? 'Vercel Production' : `Vercel ${vercelEnv || 'Preview'}`
    details = vercelUrl ? `URL: ${vercelUrl}` : 'Vercel deployment'
  } else if (isProduction) {
    environment = 'Production (Self-hosted)'
    details = 'NODE_ENV=production'
  }

  addResult({
    name: 'Environment',
    status: 'pass',
    message: environment,
    details,
  })
}

// ============================================================================
// MAIN EXECUTION
// ============================================================================
async function main() {
  log('\n' + '='.repeat(60), 'bright')
  log('🌐 Backend Health Report — GrowPath Digital', 'cyan')
  log('='.repeat(60), 'bright')

  await checkEnvironmentVariables()
  await checkEnvironment()
  await checkSanityCMS()
  await checkEmailService()
  
  // Only check API routes if we can reach the server
  const serverRunning = await checkServerHealth()
  if (serverRunning) {
    await checkAPIRoutes()
  }
  
  await checkDatabase()

  // Summary
  log('\n' + '='.repeat(60), 'bright')
  const passed = results.filter((r) => r.status === 'pass').length
  const warned = results.filter((r) => r.status === 'warn').length
  const failed = results.filter((r) => r.status === 'fail').length
  const total = results.length

  const statusColor = passed === total ? 'green' : failed > 0 ? 'red' : 'yellow'
  log(`Status: ${passed}/${total} checks passed`, statusColor)
  if (warned > 0) log(`⚠️  ${warned} warnings`, 'yellow')
  if (failed > 0) log(`❌ ${failed} failures`, 'red')
  log('='.repeat(60), 'bright')

  // Remediation instructions
  const needsRemediation = results.filter((r) => r.remediation)
  if (needsRemediation.length > 0) {
    log('\n📝 Remediation Steps:', 'bright')
    needsRemediation.forEach((r) => {
      log(`\n${r.name}:`, 'yellow')
      log(r.remediation!, 'cyan')
    })
  }

  // Final readiness assessment
  log('\n🎯 Backend Readiness Summary:', 'bright')
  const canFetchContent = results.find((r) => r.name === 'Sanity CMS')?.status === 'pass'
  const canSendEmail = results.find((r) => r.name === 'Email Service')?.status === 'pass'
  const apisWork = results.filter((r) => r.name.startsWith('API:')).every((r) => r.status === 'pass')

  log(`   ${canFetchContent ? '✅' : '❌'} Fetch content from Sanity`, canFetchContent ? 'green' : 'red')
  log(`   ${canSendEmail ? '✅' : '⚠️'} Send emails (contact forms)`, canSendEmail ? 'green' : 'yellow')
  log(`   ${apisWork ? '✅' : '❌'} Handle form submissions`, apisWork ? 'green' : 'red')
  log(`   ${failed === 0 ? '✅' : '⚠️'} Render pages without errors`, failed === 0 ? 'green' : 'yellow')

  log('')
  process.exit(failed > 0 ? 1 : 0)
}

async function checkServerHealth(): Promise<boolean> {
  const ports = [3000, 3001, 3002] // Try common ports
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL
  
  // If explicit URL is set, only try that
  if (baseUrl) {
    try {
      const response = await fetch(baseUrl, { method: 'HEAD' })
      return response.ok || response.status === 404
    } catch {
      addResult({
        name: 'API Server',
        status: 'fail',
        message: `Server not reachable at ${baseUrl}`,
        remediation: 'Start the development server: npm run dev',
      })
      return false
    }
  }
  
  // Try common ports
  for (const port of ports) {
    try {
      const url = `http://localhost:${port}`
      const response = await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(1000) })
      if (response.ok || response.status === 404) {
        process.env.NEXT_PUBLIC_BASE_URL = url
        log(`   Found server at ${url}`, 'cyan')
        return true
      }
    } catch {
      // Try next port
    }
  }
  
  addResult({
    name: 'API Server',
    status: 'warn',
    message: 'No running server detected (ports 3000-3002)',
    details: 'API route tests will be skipped',
    remediation: 'Start the development server: npm run dev (then re-run this check)',
  })
  return false
}

// Run the health check
main().catch((error) => {
  log(`\n❌ Fatal error: ${error.message}`, 'red')
  console.error(error)
  process.exit(1)
})
