import { pool } from "./pool";

export async function runMigrations(): Promise<void> {
	await pool.query(`
		CREATE TABLE IF NOT EXISTS events (
			id SERIAL PRIMARY KEY,
			name VARCHAR(255) NOT NULL,
			total_seats INT NOT NULL
		);

		CREATE TABLE IF NOT EXISTS bookings (
			id SERIAL PRIMARY KEY,
			event_id INT NOT NULL REFERENCES events(id) ON DELETE CASCADE,
			user_id VARCHAR(255) NOT NULL,
			created_at TIMESTAMP NOT NULL DEFAULT NOW()
		);

		-- Ensure one booking per user per event
		CREATE UNIQUE INDEX IF NOT EXISTS ux_bookings_event_user ON bookings(event_id, user_id);

		-- Optional helpful index for counting bookings per event
		CREATE INDEX IF NOT EXISTS ix_bookings_event_id ON bookings(event_id);
	`);
}


