# API Key Management for External Integrations

## Overview
External developers can generate and manage API keys for tool integrations (e.g., linter, IDE).

## How to Get an API Key
1. Register and log in to the Baseline Web Platform.
2. Go to the API Keys section in the dashboard.
3. Generate a new API key. Store it securely.

## Security Best Practices
- Never share your API key publicly.
- Store keys in environment variables or secret managers.
- Rotate keys regularly and revoke unused ones.

## Rate Limits
- Each API key is subject to rate limits (see documentation).
- If you receive a 429 response, reduce request frequency.

## Troubleshooting
- If your key is compromised, revoke it immediately and generate a new one.
- For support, contact the Baseline Web Platform team.
