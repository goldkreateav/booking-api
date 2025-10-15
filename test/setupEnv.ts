import dotenv from "dotenv";
import path from "path";

// Load env from .env.test if present, otherwise from .env
const envPath = (() => {
	const explicit = process.env.DOTENV_CONFIG_PATH;
	if (explicit) return explicit;
	const candidate = path.resolve(process.cwd(), ".env.test");
	try {
		require("fs").accessSync(candidate);
		return candidate;
	} catch {
		return path.resolve(process.cwd(), ".env");
	}
})();

dotenv.config({ path: envPath });

// Ensure an ephemeral port in tests if not provided
process.env.PORT = process.env.PORT || "0";

