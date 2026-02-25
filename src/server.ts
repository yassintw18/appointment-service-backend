import { env } from "./config/env";
import { createApp, ensureModelsLoaded } from "./app";

async function bootstrap() {
  ensureModelsLoaded();
  const app = await createApp();
  app.listen(env.port, () => {
    process.stdout.write(`Server started on port ${env.port}\n`);
  });
}

bootstrap().catch(err => {
  process.stderr.write(`Failed to start server: ${String(err)}\n`);
  process.exit(1);
});

