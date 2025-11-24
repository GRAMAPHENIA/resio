/**
 * Booking-related constants
 * Centralized configuration for booking business rules
 */

export const BOOKING_CONSTANTS = {
  /**
   * Time in minutes before a pending booking expires
   */
  EXPIRATION_MINUTES: 15,

  /**
   * Milliseconds per minute (for time calculations)
   */
  MILLISECONDS_PER_MINUTE: 60 * 1000,

  /**
   * Booking status values
   */
  STATUS: {
    PENDING: 'pending' as const,
    PAID: 'paid' as const,
    CANCELLED: 'cancelled' as const,
  },

  /**
   * Booking code length (first N characters of booking ID)
   */
  CODE_LENGTH: 8,
} as const;

/**
 * Helper to calculate expiration time
 */
export function getExpirationTime(): number {
  return BOOKING_CONSTANTS.EXPIRATION_MINUTES * BOOKING_CONSTANTS.MILLISECONDS_PER_MINUTE;
}

/**
 * Helper to get expiration date
 */
export function getExpirationDate(): Date {
  return new Date(Date.now() - getExpirationTime());
}

/**
 * Helper to check if a booking is expired
 */
export function isBookingExpired(createdAt: Date): boolean {
  const expirationDate = getExpirationDate();
  return createdAt < expirationDate;
}
