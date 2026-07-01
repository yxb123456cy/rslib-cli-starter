import { createConsola } from 'consola';

export const createLogger = (verbose = false) =>
  createConsola({
    level: verbose ? 4 : 3,
    formatOptions: {
      colors: true,
      compact: true,
      date: false,
    },
  });

export type AppLogger = ReturnType<typeof createLogger>;
