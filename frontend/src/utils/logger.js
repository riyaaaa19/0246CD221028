// src/utils/logger.js
import axios from "axios";

const LOG_API_URL = "http://20.244.56.144/evaluation-service/logs";

const logger = {
  /**
   * Send a log entry to server
   * @param {string} stack - e.g. "frontend"
   * @param {"info"|"warn"|"error"|"debug"} level
   * @param {string} pkg - package/module name
   * @param {string} message - log message
   * @param {object} details - optional
   */
  log: async (stack, level, pkg, message, details = {}) => {
    try {
      await axios.post(LOG_API_URL, {
        stack,
        level,
        package: pkg,
        message,
        timestamp: new Date().toISOString(),
        details
      });
    } catch (e) {
      // Fail silently
    }
  }
};

export default logger;
