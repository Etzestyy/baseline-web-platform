require('dotenv').config({ path: `.env.${process.env.NODE_ENV || 'development'}` });
const express = require('express');
const rateLimit = require('express-rate-limit');
const { db } = require('./dbService');
const authRouter = require('./auth');
const logger = require('./logger');
const authMiddleware = require('./authMiddleware');
const { isFeatureEnabled } = require('./featureFlags');
const feedbackRouter = require('./feedback');
const apiKeysRouter = require('./apiKeys');
const { searchFeatures } = require('./searchService');
const Sentry = require('./sentry');
const userPreferencesRouter = require('./userPreferences');
const pendingFeaturesRouter = require('./pendingFeatures');
const { sendAdminEmail } = require('./emailService');

const app = express();

// Request logging
app.use((req, res, next) => {
  logger.info(`${req.method} ${req.url}`);
  next();
});

// Sentry request handler
app.use(Sentry.Handlers.requestHandler());

// Body parser
app.use(express.json());

// Auth routes
app.use('/api/auth', authRouter);

// Feedback routes
app.use('/api/feedback', feedbackRouter);

// API Key management routes
app.use('/api/api-keys', apiKeysRouter);

// User preferences routes
app.use('/api/users/preferences', userPreferencesRouter);

// Protected admin route
app.get('/api/admin/features', authMiddleware, async (req, res) => {
    try {
        const features = await featureService.listFeatures();
        res.json(features);
    } catch (error) {
        logger.error('Error fetching admin features: ' + error.message);
        res.status(500).json({ error: 'Internal server error' });
    }
});


// Rate limiting middleware
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    standardHeaders: true,
    legacyHeaders: false
});
app.use(limiter);

// GET /api/features with optional filters
app.get('/api/features', async (req, res) => {
    try {
        const { browser, status, group, showArchived } = req.query;
        let query = db('web_features').select('web_features.*');
        if (!showArchived) {
            query = query.where('web_features.is_archived', false);
        }
        if (browser || status) {
            query = query
                .join('feature_support', 'web_features.id', 'feature_support.feature_id')
                .join('browsers', 'feature_support.browser_id', 'browsers.id');
            if (browser) {
                query = query.where('browsers.name', browser);
            }
            if (status) {
                query = query.where('feature_support.status', status);
            }
        }
        if (group) {
            query = query.where('web_features.group', group);
        }
        query = query.groupBy('web_features.id');
        features = await query;
        res.json(features);
    } catch (error) {
        logger.error('Error fetching features: ' + error.message);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// POST /api/lint for developer linter integration
app.post('/api/lint', async (req, res) => {
    try {
        const { code } = req.body;
        if (!code || typeof code !== 'string') {
            return res.status(400).json({ error: 'Missing or invalid code block.' });
        }

        // Example: simple regex-based feature detection
        const featureKeywords = [
            { keyword: 'async', type: 'js' },
            { keyword: 'fetch', type: 'js' },
            { keyword: 'display: grid', type: 'css' },
            // Add more keywords as needed
        ];

        // Find detected features in code
        const detected = featureKeywords.filter(fk => code.includes(fk.keyword));

        // Query DB for Baseline status of detected features
        const results = [];
        for (const feature of detected) {
            // Try to find by name or keyword
            const dbFeature = await db('web_features').where('name', 'ilike', `%${feature.keyword}%`).first();
            if (dbFeature) {
                // Get status from feature_support (latest status)
                const support = await db('feature_support')
                    .where('feature_id', dbFeature.id)
                    .orderBy('status_date', 'desc')
                    .first();
                results.push({
                    feature: dbFeature.name,
                    type: feature.type,
                    status: support ? support.status : 'unknown',
                    status_date: support ? support.status_date : null
                });
            } else {
                results.push({
                    feature: feature.keyword,
                    type: feature.type,
                    status: 'not found',
                    status_date: null
                });
            }
        }
        res.json(results);
    } catch (error) {
        console.error('Error in lint endpoint:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// GET /api/features/:id for detailed feature info
app.get('/api/features/:id', async (req, res) => {
  try {
    const feature = await db('web_features').where({ id: req.params.id }).first();
    if (!feature) return res.status(404).json({ error: 'Feature not found' });
    res.json(feature);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch feature details' });
  }
});

// GraphQL endpoint - feature flag controlled
if (isFeatureEnabled('enableGraphQL')) {
  const { ApolloServer, gql } = require('apollo-server-express');
  const FeatureService = require('./services/FeatureService');
  const featureService = new FeatureService();
  // GraphQL schema
  const typeDefs = gql`
    type Feature {
      id: ID!
      name: String!
      status: String
      group: String
      description: String
    }
    type LintResult {
      name: String
      status: String
      message: String
    }
    type Query {
      features: [Feature]
      feature(id: ID!): Feature
      lint(code: String!): LintResult
    }
  `;
  // GraphQL resolvers
  const resolvers = {
    Query: {
      features: async () => await featureService.listFeatures(),
      feature: async (_, { id }) => await featureService.getFeature(id),
      lint: async (_, { code }) => {
        // Example: parse code and return only requested fields
        // Replace with real linter logic
        return { name: 'ExampleFeature', status: 'supported', message: 'Lint passed' };
      }
    }
  };
  const apolloServer = new ApolloServer({ typeDefs, resolvers });
  (async () => {
    await apolloServer.start();
    apolloServer.applyMiddleware({ app, path: '/graphql' });
  })();
}

// GET /api/search?query=...
app.get('/api/search', async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).json({ error: 'Missing query parameter' });
    const results = await searchFeatures(query);
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: 'Search failed' });
  }
});

// GET /api/browser-market-share
app.get('/api/browser-market-share', async (req, res) => {
  try {
    const data = await db('browser_market_share').select('browser', 'market_share');
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch market share data' });
  }
});

// Pending features routes
app.use('/api/features', pendingFeaturesRouter);

// Sentry error handler
app.use(Sentry.Handlers.errorHandler());

// Error handling middleware
app.use((err, req, res, next) => {
  if (err && err.status >= 500) {
    sendAdminEmail('Critical Error', `Error: ${err.message}`);
  }
  next(err);
});

// Start server
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Backend API server running on port ${PORT}`);
});
