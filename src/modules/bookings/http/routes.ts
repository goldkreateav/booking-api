import { Router } from "express";
import { asyncHandler } from "../../../shared/http/http";
import { postReserve } from "./handlers";

export const bookingsRouter = Router();

bookingsRouter.post("/reserve", asyncHandler(postReserve));


