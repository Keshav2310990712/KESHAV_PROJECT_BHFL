require("dotenv").config();

module.exports = {
  PORT: process.env.PORT || 3300,
  EMAIL: process.env.OFFICIAL_EMAIL,
  GEMINI_API_KEY: process.env.GEMINI_API_KEY
};