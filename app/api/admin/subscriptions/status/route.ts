import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/prisma/script'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json()

    if (typeof body.status !== 'boolean') {
      return NextResponse.json(
        { success: false, error: 'Invalid status value.' },
        { status: 400 },
      )
    }

    const result = await prisma.subscription.updateMany({
      data: {
        status: body.status,
      },
    })

    return NextResponse.json({
      success: true,
      count: result.count,
      status: body.status,
      message: `Successfully updated ${result.count} subscribers.`,
    })
  } catch (error) {
    console.error('Subscription status update error:', error)

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to update subscriber statuses.',
      },
      { status: 500 },
    )
  }
}
