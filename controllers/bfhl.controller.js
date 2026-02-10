const {
  fibonacci,
  filterPrimes,
  calculateLCM,
  calculateHCF
} = require("../utils/math.utils");

const { askAI } = require("../services/ai.service");

exports.handleRequest = async (req, res) => {
  try {
    const body = req.body;
    const keys = Object.keys(body);

    if (keys.length !== 1) {
      return res.status(400).json({
        is_success: false,
        error: "Exactly one key is required"
      });
    }

    const key = keys[0];
    const value = body[key];
    let data;

    switch (key) {
      case "fibonacci":
        if (!Number.isInteger(value) || value < 0)
          throw new Error("Invalid fibonacci input");
        data = fibonacci(value);
        break;

      case "prime":
        if (!Array.isArray(value) || value.length === 0 || !value.every(n => Number.isInteger(n))
        ) {
        throw new Error("Invalid prime input");
        }
        data = filterPrimes(value);

        break;

      case "lcm":
        if (!Array.isArray(value) || value.length < 2 || !value.every(n => Number.isInteger(n) && n > 0)
        ) {
        throw new Error("Invalid LCM input");
        }
        data = calculateLCM(value);

        break;

      case "hcf":
        if (!Array.isArray(value) || value.length < 2 || !value.every(n => Number.isInteger(n) && n > 0)
        ) {
        throw new Error("Invalid HCF input");
        }
        data = calculateHCF(value);

        break;

      case "AI":
        if (typeof value !== "string" || value.trim().length === 0)
        throw new Error("AI input must be non-empty string");
        data = await askAI(value);

        break;

      default:
        throw new Error("Invalid request key");
    }

    return res.status(200).json({
      is_success: true,
      official_email: process.env.OFFICIAL_EMAIL,
      data
    });
  } catch (err) {
    return res.status(400).json({
      is_success: false,
      error: err.message
    });
  }
};
