import type { Server } from 'node:http';

import { DEFAULT_HOST, DEFAULT_PORT, startServer } from './server';

export function parsePort(rawValue: string | undefined): number {
  if (rawValue === undefined || rawValue.trim() === '') {
    return DEFAULT_PORT;
  }

  const port = Number(rawValue);

  if (!Number.isInteger(port) || port < 0 || port > 65_535) {
    console.warn(`[server] invalid PORT "${rawValue}", using ${DEFAULT_PORT}`);
    return DEFAULT_PORT;
  }

  return port;
}

export function parseHost(rawValue: string | undefined): string {
  const host = rawValue?.trim();
  return host && host.length > 0 ? host : DEFAULT_HOST;
}

function registerShutdownHandlers(server: Server): void {
  let shuttingDown = false;

  const shutdown = (signal: NodeJS.Signals): void => {
    if (shuttingDown) {
      return;
    }

    shuttingDown = true;
    console.log(`[server] received ${signal}, closing HTTP server`);

    server.close((error) => {
      if (error) {
        console.error('[server] failed to close HTTP server', error);
        process.exitCode = 1;
        return;
      }

      console.log('[server] HTTP server closed');
    });
  };

  process.once('SIGINT', () => shutdown('SIGINT'));
  process.once('SIGTERM', () => shutdown('SIGTERM'));
}

export function bootstrap(): Server {
  const port = parsePort(process.env.PORT);
  const host = parseHost(process.env.HOST);
  const server = startServer({ port, host });

  server.on('error', (error: Error) => {
    console.error('[server] HTTP server error', error);
    process.exitCode = 1;
  });

  registerShutdownHandlers(server);

  return server;
}

if (require.main === module) {
  try {
    bootstrap();
  } catch (error) {
    console.error('[server] failed to start', error);
    process.exitCode = 1;
  }
}