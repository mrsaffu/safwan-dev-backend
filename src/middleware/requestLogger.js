import pinoHttp from 'pino-http';
import { logger } from '../config/logger.js';

/**
 * requestLogger — structured per-request logging. Request headers are not
 * written to logs because platforms such as Vercel may add credentials and
 * proxy signatures. Skips noisy health-check logs.
 */
export const requestLogger = pinoHttp({
  logger,
  redact: ['req.headers'],
  autoLogging: {
    ignore: (req) => req.url === '/health',
  },
  customLogLevel: (req, res, err) => {
    if (err || res.statusCode >= 500) return 'error';
    if (res.statusCode >= 400) return 'warn';
    return 'info';
  },
});

export default requestLogger;
