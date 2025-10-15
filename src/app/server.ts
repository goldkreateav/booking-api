import express from "express";
import { config } from "../config/env";
import { errorHandler } from "../shared/middleware/errorHandler";
import { runMigrations } from "../db/migrations";
import { bookingsRouter } from "../modules/bookings/http/routes";

export function createApp() {
	const app = express();
	app.use(express.json());
	app.use("/api/bookings", bookingsRouter);
	app.use(errorHandler);
	return app;
}

async function bootstrap() {
	await runMigrations();
	const app = createApp();
	app.listen(config.port, () => {
		console.log(`Server running on http://localhost:${config.port}`);
	});
}

if (require.main === module) {
	bootstrap().catch((err) => {
		console.error("Failed to start server", err);
		process.exit(1);
	});
}


