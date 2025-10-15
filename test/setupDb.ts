import { runMigrations } from "../src/db/migrations";
import { pool } from "../src/db/pool";

beforeAll(async () => {
	await runMigrations();
});

beforeEach(async () => {
	await pool.query("TRUNCATE TABLE bookings RESTART IDENTITY CASCADE");
	await pool.query("TRUNCATE TABLE events RESTART IDENTITY CASCADE");
});

afterAll(async () => {
	await pool.end();
});


