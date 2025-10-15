import request from "supertest";
import { createApp } from "../src/app/server";
import { pool } from "../src/db/pool";

describe("POST /api/bookings/reserve", () => {
	const app = createApp();

	async function insertEvent(name: string, totalSeats: number): Promise<number> {
		const { rows } = await pool.query<{ id: number }>(
			"INSERT INTO events(name, total_seats) VALUES($1, $2) RETURNING id",
			[name, totalSeats]
		);
		return rows[0].id;
	}

	it("returns 400 on invalid body", async () => {
		const res = await request(app).post("/api/bookings/reserve").send({});
		expect(res.status).toBe(400);
	});

	it("returns 404 if event not found", async () => {
		const res = await request(app)
			.post("/api/bookings/reserve")
			.send({ event_id: 9999, user_id: "u1" });
		expect(res.status).toBe(404);
	});

	it("creates booking and returns 201", async () => {
		const eventId = await insertEvent("Test", 2);
		const res = await request(app)
			.post("/api/bookings/reserve")
			.send({ event_id: eventId, user_id: "u1" });
		expect(res.status).toBe(201);
		expect(res.body?.data?.event_id).toBe(eventId);
		expect(res.body?.data?.user_id).toBe("u1");
	});

	it("prevents duplicate booking for same user", async () => {
		const eventId = await insertEvent("Limited", 2);
		await request(app).post("/api/bookings/reserve").send({ event_id: eventId, user_id: "u1" });
		const res = await request(app).post("/api/bookings/reserve").send({ event_id: eventId, user_id: "u1" });
		expect(res.status).toBe(409);
	});

	it("enforces capacity limit", async () => {
		const eventId = await insertEvent("OneSeat", 1);
		const r1 = await request(app).post("/api/bookings/reserve").send({ event_id: eventId, user_id: "u1" });
		expect(r1.status).toBe(201);
		const r2 = await request(app).post("/api/bookings/reserve").send({ event_id: eventId, user_id: "u2" });
		expect(r2.status).toBe(409);
	});
});


