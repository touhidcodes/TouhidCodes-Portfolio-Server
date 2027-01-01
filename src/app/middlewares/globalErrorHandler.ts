import type { ErrorRequestHandler } from "express";
import { ZodError } from "zod";
import { Prisma } from "../../../generated/prisma/client";
import APIError from "../errors/APIError";

const globalErrorHandler: ErrorRequestHandler = (error: unknown, _req, res, _next) => {
  if (error instanceof ZodError) {
    res.status(400).json({
      success: false,
      message: error.issues[0]?.message ?? "Invalid request",
      errorDetails: error.issues,
    });
    return;
  }

  let status = 500;
  let message = "Something went wrong!";
  if (error instanceof APIError) {
    status = error.statusCode;
    message = error.message;
  } else if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2025") {
      status = 404;
      message = "Resource not found";
    } else if (error.code === "P2002") {
      status = 409;
      message = "A record with that unique value already exists";
    }
  } else if (error instanceof Error && error.name === "TokenExpiredError") {
    status = 401;
    message = "Unauthorized Access!";
  }
  res.status(status).json({ success: false, message });
};

export default globalErrorHandler;