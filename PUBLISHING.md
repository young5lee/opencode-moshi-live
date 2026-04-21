# Publishing

## 1. Prepare Metadata

Update these fields in `package.json`:

- `repository.url`
- `homepage`
- `bugs.url`

## 2. Verify Package Contents

```bash
bun install
bun run typecheck
npm pack --dry-run
```

## 3. Publish

```bash
npm publish
```

Or with Bun:

```bash
bun publish
```

## 4. Install Test

After publishing, verify installation in a clean shell:

```bash
opencode plugin opencode-moshi-live --global
bunx opencode-moshi-live token YOUR_TOKEN_HERE
```

## 5. Register in Ecosystem

Add the package to:

- OpenCode ecosystem list
- awesome-opencode or similar community lists
