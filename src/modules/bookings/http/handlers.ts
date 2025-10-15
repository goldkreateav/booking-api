import type { Request, Response } from "express";
import { z } from "zod";
import { withTransaction } from "../../../db/pool";
import { reserveBooking } from "../commands/reserveBooking";

const reserveSchema = z.object({
	event_id: z.number().int().positive(),
	user_id: z.string().min(1),
});

export async function postReserve(req: Request, res: Response): Promise<void> {
	const parsed = reserveSchema.safeParse(req.body);
	if (!parsed.success) {
		res.status(400).json({ error: { code: "VALIDATION_ERROR", message: parsed.error.message } });
		return;
	}

	const result = await withTransaction((client) => reserveBooking(client, parsed.data));
	res.status(201).json({ data: result });
}


