const sum = require("./sum.js");

test('should sum up two numbers', () => {
  expect(sum(1,2)).toBe(3);
})