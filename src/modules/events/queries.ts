import type { PoolClient } from "pg";

export async function getEventTotalSeats(client: PoolClient, eventId: number): Promise<number | null> {
	const { rows } = await client.query<{ total_seats: number }>(
		"SELECT total_seats FROM events WHERE id = $1",
		[eventId]
	);
	if (rows.length === 0) return null;
	return rows[0].total_seats;
}

export async function getCurrentBookingsCount(client: PoolClient, eventId: number): Promise<number> {
	const { rows } = await client.query<{ count: string }>(
		"SELECT COUNT(*)::text as count FROM bookings WHERE event_id = $1",
		[eventId]
	);
	return Number(rows[0].count);
}


