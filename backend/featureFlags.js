// Simple feature flag system
const flags = {
  enableGraphQL: true, // Example: control GraphQL endpoint rollout
};

function isFeatureEnabled(flag) {
  return !!flags[flag];
}

module.exports = { isFeatureEnabled, flags };
