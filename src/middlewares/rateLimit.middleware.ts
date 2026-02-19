import rateLimiter from "express-rate-limit";

export const globalRateLimitMiddleware = rateLimiter({
  windowMs: 1000 * 60 * 15,
  limit: 100,
  message: "Too many request, limit overpassed",
  statusCode: 429,
});
