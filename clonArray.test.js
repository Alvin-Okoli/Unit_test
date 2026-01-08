const cloneArray = require("./cloneArray");

test('should clone an array', () => {
  const original = [1, 2, 3];
  const cloned = cloneArray(original);
    expect(cloned).toEqual(original);
    expect(cloned).not.toBe(original); // Ensure it's a different reference
});