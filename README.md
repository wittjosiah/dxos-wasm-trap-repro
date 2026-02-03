# DXOS WASM Trap Reproduction

This repo demonstrates a wasm trap issue when using `@dxos/client` with Moon's `packageManager` setting.

## Issue

When `.moon/toolchain.yml` has `packageManager: pnpm` configured, the DXOS client fails with a wasm trap error during initialization.

## Steps to Reproduce

1. Install dependencies:
   ```bash
   pnpm install
   ```

2. Run the dev server:
   ```bash
   pnpm dev
   ```

3. Open browser - you will see a wasm trap error in the console.

## Workaround

Remove or comment out the `packageManager` line in `.moon/toolchain.yml`:

```yaml
node:
  # packageManager: pnpm  # Comment this out
  version: 22.11.0
```

## Environment

- @dxos/client: 0.8.3
- @dxos/react-client: 0.8.3
- Moon: latest
- Node: 22.x
- pnpm: 10.x
