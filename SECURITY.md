# Security

## Data Sent to Moshi

This plugin sends normalized OpenCode event metadata to the Moshi API.

Examples of data that may be sent:

- tool names
- short tool descriptions
- file paths
- permission request summaries
- short reasoning or reply summaries
- session state transitions such as completion or retry

This plugin is not designed for environments where even lightweight metadata must never leave the machine.

## Data Not Intentionally Sent

The plugin is not intended to upload:

- full repository contents
- full file bodies
- environment variable values
- the full OpenCode transcript

## Token Handling

- The Moshi token is stored locally at `~/.config/moshi/token`
- The token is not written into project files
- The token is not packaged for npm publish

## Recommended Review Before Publish

Run these commands before each release:

```bash
bun run typecheck
npm pack --dry-run
```

Review the packed file list and confirm no local-only files or secrets are included.

## Reporting

If you find a security issue, please report it privately to the maintainer before opening a public issue.
