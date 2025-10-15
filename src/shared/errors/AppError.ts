export class AppError extends Error {
	public readonly status: number;
	public readonly code: string;

	constructor(status: number, code: string, message: string) {
		super(message);
		this.status = status;
		this.code = code;
	}
}

export class ValidationError extends AppError {
	constructor(message: string) {
		super(400, "VALIDATION_ERROR", message);
	}
}

export class ConflictError extends AppError {
	constructor(message: string) {
		super(409, "CONFLICT", message);
	}
}

export class NotFoundError extends AppError {
	constructor(message: string) {
		super(404, "NOT_FOUND", message);
	}
}


