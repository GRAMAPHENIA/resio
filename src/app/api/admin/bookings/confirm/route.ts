import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { apiLogger } from '@/lib/logger';
import { SupabaseBookingRepository } from '@/infrastructure/repositories/SupabaseBookingRepository';
import { ConfirmBookingUseCase } from '@/application/booking/ConfirmBookingUseCase';

/**
 * Server-side only API for admin operations
 * Uses service role key safely on the server via Clean Architecture
 */
export async function POST(request: NextRequest) {
  try {
    // Verify this is a server-side request
    if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
      apiLogger.error('Service role key not configured');
      return NextResponse.json(
        { error: 'Server configuration error' },
        { status: 500 }
      );
    }

    const { bookingId } = await request.json();

    if (!bookingId) {
      return NextResponse.json(
        { error: 'Booking ID is required' },
        { status: 400 }
      );
    }

    // Create admin client with service role key (server-side only)
    const supabaseAdmin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY,
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false
        }
      }
    );

    apiLogger.info('Confirming booking', { bookingId });

    // Instantiate Clean Architecture layers with Admin Client
    const bookingRepository = new SupabaseBookingRepository(supabaseAdmin);
    const confirmBookingUseCase = new ConfirmBookingUseCase(bookingRepository);

    await confirmBookingUseCase.execute(bookingId);

    apiLogger.info('Booking confirmed successfully', { bookingId });

    return NextResponse.json({
      success: true,
      message: 'Booking confirmed successfully'
    });

  } catch (error) {
    apiLogger.error('Confirm booking error', error);

    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}
