import { NextResponse } from 'next/server'
import { client, getSanityConfig } from '@/lib/sanity'

export async function GET() {
  const startTime = Date.now()

  // CORS headers
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  }

  try {
    // Step 1: Check environment variables
    const config = getSanityConfig()
    
    console.log('[Sanity Status] Checking configuration...')
    console.log('[Sanity Status] Project ID:', config.projectId ? '✓ Set' : '✗ Missing')
    console.log('[Sanity Status] Dataset:', config.dataset)
    console.log('[Sanity Status] API Token:', config.hasToken ? '✓ Set' : '✗ Missing')

    if (!config.projectId) {
      console.error('[Sanity Status] ERROR: NEXT_PUBLIC_SANITY_PROJECT_ID is not set')
      return NextResponse.json(
        {
          connected: false,
          error: 'NEXT_PUBLIC_SANITY_PROJECT_ID environment variable is missing',
          projectId: null,
          dataset: config.dataset,
          responseTimeMs: Date.now() - startTime,
        },
        { status: 500, headers }
      )
    }

    if (!config.dataset) {
      console.error('[Sanity Status] ERROR: NEXT_PUBLIC_SANITY_DATASET is not set')
      return NextResponse.json(
        {
          connected: false,
          error: 'NEXT_PUBLIC_SANITY_DATASET environment variable is missing',
          projectId: config.projectId,
          dataset: null,
          responseTimeMs: Date.now() - startTime,
        },
        { status: 500, headers }
      )
    }

    // Step 2: Attempt a test query
    console.log('[Sanity Status] Attempting GROQ query...')
    const queryStartTime = Date.now()
    
    const testQuery = '*[_type == "post"][0...1]{ _id, title, _type, _createdAt }'
    const result = await client.fetch(testQuery)
    
    const queryTime = Date.now() - queryStartTime
    const totalTime = Date.now() - startTime

    console.log(`[Sanity Status] ✓ Query successful in ${queryTime}ms`)
    console.log('[Sanity Status] Fetched documents:', result.length)
    if (result.length > 0) {
      console.log('[Sanity Status] Sample document:', result[0])
    } else {
      console.warn('[Sanity Status] Warning: No "post" documents found in dataset')
    }

    // Step 3: Return success response
    return NextResponse.json(
      {
        connected: true,
        projectId: config.projectId,
        dataset: config.dataset,
        hasToken: config.hasToken,
        responseTimeMs: totalTime,
        queryTimeMs: queryTime,
        fetchedSample: result,
        documentsFound: result.length,
        message: result.length > 0 
          ? 'Sanity connection verified successfully.' 
          : 'Sanity connection verified, but no "post" documents found. The dataset may be empty or you may need to create content.',
      },
      { status: 200, headers }
    )
  } catch (error) {
    const totalTime = Date.now() - startTime
    
    console.error('[Sanity Status] ✗ Connection failed')
    console.error('[Sanity Status] Error details:', error)
    
    // Extract meaningful error message
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred'
    const errorStack = error instanceof Error ? error.stack : undefined

    console.error('[Sanity Status] Error message:', errorMessage)
    if (errorStack) {
      console.error('[Sanity Status] Stack trace:', errorStack)
    }

    return NextResponse.json(
      {
        connected: false,
        error: errorMessage,
        errorType: error instanceof Error ? error.constructor.name : typeof error,
        projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || null,
        dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || null,
        responseTimeMs: totalTime,
        message: 'Failed to connect to Sanity CMS. Check console logs for details.',
      },
      { status: 500, headers }
    )
  }
}

// Handle OPTIONS for CORS preflight
export async function OPTIONS() {
  return NextResponse.json(
    {},
    {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      },
    }
  )
}
