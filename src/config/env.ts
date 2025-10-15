import dotenv from "dotenv";

dotenv.config();

export const config = {
	port: Number(process.env.PORT ?? 3000),
	databaseUrl: process.env.DATABASE_URL ?? "postgres://postgres:postgres@localhost:5432/booking",
};

export function assertConfig(): void {
	if (!config.databaseUrl) {
		throw new Error("DATABASE_URL is required");
	}
}


