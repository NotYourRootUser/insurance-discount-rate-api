const { calcCarValue } = require("../src/services/carValue.service");

describe("API1 calcCarValue", () => {
  test("Accord 2005 returns 6405", () => {
    expect(calcCarValue({ model: "Accord", year: 2005 })).toBe(6405);
  });

  test("spaces ignored", () => {
    expect(calcCarValue({ model: "A c c o r d", year: 2005 })).toBe(6405);
  });

  test("symbols ignored", () => {
    expect(calcCarValue({ model: "Accord!", year: 2005 })).toBe(6405);
  });

  test("empty model throws error", () => {
    expect(() => calcCarValue({ model: "", year: 2005 })).toThrow();
  });

  test("negative year throws error", () => {
    expect(() => calcCarValue({ model: "Accord", year: -1 })).toThrow();
  });
  
  test("single letter Z returns 4600", () => {
    expect(calcCarValue({ model: "Z", year: 2000 })).toBe(4600);
  });
});
