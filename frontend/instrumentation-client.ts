import { initObserve } from '@nestjs/observe-browser/next';

// NestJS Observe browser telemetry. The public key is inlined at build time and only the
// CI image build passes it, so `next dev` and local `docker compose` builds don't report.
const publicKey = process.env.NEXT_PUBLIC_OBSERVE_KEY;

initObserve({
  enabled: process.env.NODE_ENV === 'production' && !!publicKey,
  publicKey: publicKey ?? '',
  environment: 'production',
  // Matches the --release its source maps were uploaded under (see Dockerfile).
  release: process.env.NEXT_PUBLIC_OBSERVE_RELEASE,
});
