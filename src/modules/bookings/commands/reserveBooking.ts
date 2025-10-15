import type { PoolClient } from "pg";
import { ConflictError, NotFoundError, ValidationError } from "../../../shared/errors/AppError";
import { getCurrentBookingsCount, getEventTotalSeats } from "../../events/queries";

export interface ReserveBookingInput {
	event_id: number;
	user_id: string;
}

export interface ReserveBookingResult {
	id: number;
	event_id: number;
	user_id: string;
	created_at: string;
}

export async function reserveBooking(client: PoolClient, input: ReserveBookingInput): Promise<ReserveBookingResult> {
	if (!Number.isInteger(input.event_id) || input.event_id <= 0) {
		throw new ValidationError("event_id must be a positive integer");
	}
	if (!input.user_id || input.user_id.trim().length === 0) {
		throw new ValidationError("user_id is required");
	}

	const totalSeats = await getEventTotalSeats(client, input.event_id);
	if (totalSeats === null) {
		throw new NotFoundError("Event not found");
	}

	// Attempt idempotent insert protected by unique index (event_id, user_id)
	try {
		const currentCount = await getCurrentBookingsCount(client, input.event_id);
		if (currentCount >= totalSeats) {
			throw new ConflictError("No seats available");
		}
		const { rows } = await client.query<ReserveBookingResult>(
			`INSERT INTO bookings(event_id, user_id)
			 VALUES($1, $2)
			 ON CONFLICT (event_id, user_id) DO NOTHING
			 RETURNING id, event_id, user_id, created_at::text`,
			[input.event_id, input.user_id]
		);
		if (rows.length === 0) {
			// Already booked by this user
			throw new ConflictError("User already booked for this event");
		}
		return rows[0];
	} catch (err) {
		throw err;
	}
}


