const redis = require('redis');
const { promisify } = require('util');
const client = redis.createClient();
const getAsync = promisify(client.get).bind(client);
const setAsync = promisify(client.set).bind(client);

async function cacheMiddleware(req, res, next) {
  if (req.method !== 'GET' || req.path !== '/api/features') return next();
  const cacheKey = JSON.stringify(req.query);
  const cached = await getAsync(cacheKey);
  if (cached) {
    return res.json(JSON.parse(cached));
  }
  res.sendResponse = res.json;
  res.json = async (body) => {
    await setAsync(cacheKey, JSON.stringify(body), 'EX', 300);
    res.sendResponse(body);
  };
  next();
}

module.exports = { cacheMiddleware, client };
