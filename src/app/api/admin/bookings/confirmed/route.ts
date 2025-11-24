import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { apiLogger } from '@/lib/logger';
import { SupabaseBookingRepository } from '@/infrastructure/repositories/SupabaseBookingRepository';
import { GetAdminBookingsUseCase } from '@/application/booking/GetAdminBookingsUseCase';

/**
 * Server-side only API to get confirmed bookings
 */
export async function GET(request: NextRequest) {
  try {
    if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
      apiLogger.error('Service role key not configured');
      return NextResponse.json(
        { error: 'Server configuration error' },
        { status: 500 }
      );
    }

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

    apiLogger.info('Fetching confirmed bookings');

    // Instantiate Clean Architecture layers with Admin Client
    const bookingRepository = new SupabaseBookingRepository(supabaseAdmin);
    const getAdminBookingsUseCase = new GetAdminBookingsUseCase(bookingRepository);

    const bookings = await getAdminBookingsUseCase.execute('paid');

    apiLogger.info('Confirmed bookings fetched', { count: bookings.length });

    return NextResponse.json({
      success: true,
      data: bookings
    });

  } catch (error) {
    apiLogger.error('Get confirmed bookings error', error);

    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}
