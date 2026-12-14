
function validateConfig(config) {
  const errors = [];

  const port = Number(config.PORT);

  if (
    !config.PORT ||
    !Number.isInteger(port) ||
    port < 1 ||
    port > 65535
  ) {
    errors.push('Invalid PORT');
  }

  if (!config.CLIENT_URL) {
    errors.push('CLIENT_URL is required');
  }

  if (!config.MONGO_URI) {
    errors.push('MONGO_URI is required');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

module.exports = validateConfig;
