import { BookingRepository } from '@/domain/repositories/BookingRepository';
import { BookingStatus } from '@/domain/value-objects/BookingStatus';
import { Booking } from '@/domain/entities/Booking';

export class GetAdminBookingsUseCase {
    constructor(private bookingRepository: BookingRepository) { }

    async execute(statusStr: 'pending' | 'paid' | 'cancelled'): Promise<Booking[]> {
        let status: BookingStatus;

        switch (statusStr) {
            case 'pending':
                status = BookingStatus.pending();
                break;
            case 'paid':
                status = BookingStatus.paid();
                break;
            case 'cancelled':
                status = BookingStatus.cancelled();
                break;
            default:
                throw new Error('Estado inválido');
        }

        return this.bookingRepository.findByStatus(status);
    }
}
