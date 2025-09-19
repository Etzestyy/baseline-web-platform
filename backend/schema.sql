-- Table: users
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- Table: web_features
CREATE TABLE web_features (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    code_snippets JSONB,
    is_archived BOOLEAN DEFAULT FALSE
);

-- Table: browsers
CREATE TABLE browsers (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    version VARCHAR(50) NOT NULL
);

-- Table: feature_support (junction table)
CREATE TABLE feature_support (
    id SERIAL PRIMARY KEY,
    feature_id INTEGER NOT NULL REFERENCES web_features(id) ON DELETE CASCADE,
    browser_id INTEGER NOT NULL REFERENCES browsers(id) ON DELETE CASCADE,
    status VARCHAR(50) NOT NULL, -- e.g., 'widely available', 'newly available', 'limited'
    status_date DATE NOT NULL,
    CONSTRAINT unique_feature_browser UNIQUE (feature_id, browser_id)
);

-- Table: feedback
CREATE TABLE IF NOT EXISTS feedback (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  type VARCHAR(32) NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: api_keys
CREATE TABLE IF NOT EXISTS api_keys (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  key_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  revoked BOOLEAN DEFAULT FALSE
);

-- Table: user_preferences
CREATE TABLE IF NOT EXISTS user_preferences (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  preferred_browser VARCHAR(64),
  preferred_status VARCHAR(32),
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: browser_market_share
CREATE TABLE IF NOT EXISTS browser_market_share (
  id SERIAL PRIMARY KEY,
  browser VARCHAR(64) NOT NULL,
  market_share FLOAT NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: pending_features
CREATE TABLE IF NOT EXISTS pending_features (
  id SERIAL PRIMARY KEY,
  name VARCHAR(128) NOT NULL,
  status VARCHAR(32),
  browser VARCHAR(64),
  submitted_by INTEGER REFERENCES users(id),
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  reviewed BOOLEAN DEFAULT FALSE,
  approved BOOLEAN DEFAULT FALSE
);

-- Indexes for performance
CREATE INDEX idx_feature_support_feature_id ON feature_support(feature_id);
CREATE INDEX idx_feature_support_browser_id ON feature_support(browser_id);
CREATE INDEX idx_feature_support_status ON feature_support(status);