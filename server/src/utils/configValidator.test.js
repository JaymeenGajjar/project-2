
const test = require('node:test');
const assert = require('node:assert');
const validateConfig = require('./configValidator');

test('should accept valid configuration', () => {
  const result = validateConfig({
    PORT: '5000',
    CLIENT_URL: 'http://localhost:5173',
    MONGO_URI: 'mongodb://localhost:27017/myproject',
  });

  assert.strictEqual(result.valid, true);
  assert.deepStrictEqual(result.errors, []);
});

test('should reject missing configuration', () => {
  const result = validateConfig({
    PORT: '',
    CLIENT_URL: '',
    MONGO_URI: '',
  });

  assert.strictEqual(result.valid, false);
  assert.strictEqual(result.errors.length, 3);
});

test('should reject an invalid port', () => {
  const result = validateConfig({
    PORT: '99999',
    CLIENT_URL: 'http://localhost:5173',
    MONGO_URI: 'mongodb://localhost:27017/myproject',
  });

  assert.strictEqual(result.valid, false);
  assert.ok(result.errors.includes('Invalid PORT'));
});

