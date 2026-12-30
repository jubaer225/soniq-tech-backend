import type { ErrorRequestHandler } from "express";
import { ZodError } from "zod";
import { AppError } from "../shared/error/AppError.js";

export const errorHandler: ErrorRequestHandler = (error, _req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  let statusCode = 500;
  let message = "Internal Server Error";
  let errors: { path: string; message: string }[] | undefined;

  if (error instanceof AppError) {
    statusCode = error.statusCode;
    message = error.message;
  } else if (error instanceof ZodError) {
    statusCode = 400;
    message = "Validation failed";
    errors = error.issues.map((issue) => ({
      path: issue.path.join(".") || "body",
      message: issue.message,
    }));
  } else if (error?.name === "CastError") {
    statusCode = 400;
    const field = error?.path || "id";
    const value = error?.value ?? "unknown";
    message = `Invalid ${field} value: ${value}`;
  } else if (error?.code === 11000) {
    statusCode = 409;
    const fields = Object.keys(error?.keyValue ?? error?.keyPattern ?? {});
    const fieldList = fields.length > 0 ? fields.join(", ") : "field";
    message = `Duplicate ${fieldList} already exists`;
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(errors ? { errors } : {}),
  });
};