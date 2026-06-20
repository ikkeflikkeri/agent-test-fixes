const { processPayment, validateCard } = require("../src/payment.js");
const assert = require("assert");

// Test 1: Process valid payment
assert.strictEqual(processPayment(100), 100, "Should process payment correctly");

// Test 2: Validate card number
assert.strictEqual(validateCard("1234567890123456"), true, "Should validate 16-digit card");

// Test 3: Reject negative amounts
try {
  processPayment(-50);
  throw new Error("Should have thrown for negative amount");
} catch (e) {
  assert.strictEqual(e.message, "Amount must be positive");
}

console.log("✓ All tests passed");
