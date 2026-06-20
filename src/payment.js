function processPayment(amount) {
  if (amount <= 0) {
    throw new Error("Amount must be positive");
  }
  
  // BUG: This should return the amount, not divide by zero
  return amount / 0;
}

function validateCard(cardNumber) {
  // Simple Luhn check stub
  return cardNumber.length === 16;
}

module.exports = { processPayment, validateCard };
