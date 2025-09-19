# Visual Regression Testing

## Overview
Automated visual regression tests catch unintended UI changes in frontend components.

## Setup
1. **Storybook**
   - Stories for all React components are documented in `src/*.stories.js`.
   - Storybook config is in `.storybook/`.
2. **Chromatic or Cypress Integration**
   - Integrate Chromatic (recommended for Storybook) or Cypress for visual regression.
   - Add Chromatic to CI pipeline to take snapshots and compare against baseline.
   - Fail build if visual changes are detected.

## Example
- See `App.stories.js` for a sample Storybook story.
- See `.storybook/main.js` and `.storybook/preview.js` for configuration.
