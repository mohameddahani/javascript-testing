import { checkNumber } from "../srcs/main";

describe("checkNumber", () => {
  test("First Test", () => {
    const result = checkNumber(2);
    expect(result).toBe(2);
  });

  test("Second Test", () => {
    const result = checkNumber(-2);
    expect(result).toBe(0);
  });

  test("Third Test", () => {
    const result = checkNumber(0);
    expect(result).toBe(0);
  });
});
