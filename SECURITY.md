# Security Policy

## Supported Versions

heliXom is an actively evolving open-source project without a formal LTS release line yet. Security fixes are applied to the latest code on the `main` branch.

| Branch / Release | Supported |
| ---------------- | --------- |
| `main` (latest)  | :white_check_mark: |
| Older tags / pre-releases (e.g. `v0.0.2`) | :x: |

## Reporting a Vulnerability

Please **do not** report security vulnerabilities through public GitHub issues, pull requests, or discussions.

Instead, report vulnerabilities privately via one of the following:

1. **GitHub Security Advisories:** If private vulnerability reporting is enabled on this repository, use the **Security → Report a vulnerability** button.
2. **Email:** Send details to `x@risg.in` with `[SECURITY] heliXom` in the subject line.

Please include as much of the following as you can:

- Description of the vulnerability and affected file(s) or component(s)
- Steps to reproduce or proof of concept
- Potential impact and any suggested remediation

## What to Expect

Reports are reviewed on a best-effort basis. We aim to acknowledge receipt within **7 days**, investigate and confirm the issue, and coordinate a fix before public disclosure.

## Contributor Security Guidelines

- Never commit API keys, tokens, credentials, service-account JSON files, or `.env` files.
- Use environment variables for secrets and configuration (keep only sanitized `.env.example` files in Git).
- Avoid committing local databases (`db.sqlite3`) that may contain personal or test user data.
- Keep Python and Node.js dependencies updated and review Dependabot alerts when modifying a component.
