# CDN Setup for Baseline Web Platform Frontend

## Overview
To optimize global load times, static assets for the frontend are served via a Content Delivery Network (CDN).

## Steps
1. **Upload Static Assets to S3**
   - Build the frontend and upload the contents of the `build/` directory to an AWS S3 bucket.
2. **Configure CloudFront**
   - Create a CloudFront distribution pointing to the S3 bucket as the origin.
   - Set cache-control headers on assets for optimal caching (e.g., `Cache-Control: public, max-age=31536000`).
3. **Update DNS**
   - Point your domain (e.g., `baseline-web.dev`) to the CloudFront distribution.
4. **Verify**
   - Access the site and confirm assets are served from the CDN.

## Notes
- For other providers (e.g., Cloudflare), follow similar steps: upload assets, configure caching, update DNS.
- See `Dockerfile` for frontend build instructions.
