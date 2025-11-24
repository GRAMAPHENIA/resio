import { BookingRepository } from '@/domain/repositories/BookingRepository';
import { BookingStatus } from '@/domain/value-objects/BookingStatus';

export class ConfirmBookingUseCase {
  constructor(private bookingRepository: BookingRepository) {}

  async execute(bookingId: string): Promise<void> {
    const booking = await this.bookingRepository.findById(bookingId);

    if (!booking) {
      throw new Error('Reserva no encontrada');
    }

    booking.confirm(); // Asumiendo que la entidad Booking tiene este método de negocio
    
    await this.bookingRepository.update(booking);
  }
}
