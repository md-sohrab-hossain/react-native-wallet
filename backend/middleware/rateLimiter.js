import rateLimit from "../config/upstash.js";

const rateLimiter = async (req, res, next) => {
  try {
    const identifier = req.ip;
    const { success } = await rateLimit.limit(`rate-limit-${identifier}`);

    if (!success) {
      return res
        .status(429)
        .json({ message: "Too many requests, please try again later." });
    }

    next();
  } catch (error) {
    console.error("Rate Limiter Error:", error);
    next(error);
  }
};

export default rateLimiter;
