# Headless CMS Setup (Strapi)

## Overview
Static content (home page, FAQs, blog posts) is managed via a headless CMS (Strapi) for easy updates by non-developers.

## Steps
1. Install Strapi in the `cms/` directory:
   ```bash
   npx create-strapi-app@latest cms --quickstart
   ```
2. Define content types for FAQ, HomePage, BlogPost, etc.
3. Update frontend to fetch content from the Strapi API.
4. Editors can update content via the Strapi admin panel.

## Notes
- Strapi runs as a separate service in the monorepo.
- API endpoints are documented in the Strapi admin panel.
