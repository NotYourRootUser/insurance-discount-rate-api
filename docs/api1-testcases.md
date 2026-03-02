# API1 Test Cases Car Value Calculation

| Test Case Number | Input (model, year) | Expected Output ($ value) | Test Description |
|---|---|---|---|
| 1 | "Accord", 2005 | 6405 | Standard valid input |
| 2 | "Corolla", 2020 | 9620 | Valid input different model |
| 3 | "accord", 2005 | 6405 | Lowercase model handled correctly |
| 4 | "A c c o r d", 2005 | 6405 | Spaces ignored |
| 5 | "Accord!", 2005 | 6405 | Symbols ignored |
| 6 | "", 2005 | error message | Empty model invalid |
| 7 | "Accord", -1 | error message | Negative year invalid |
| 8 | "Accord", "2005" | error message | Year wrong data type |
| 9 | null, 2005 | error message | Null model invalid |
| 10 | "@#$", 2005 | error message | Model with no letters invalid |
| 11 | "Z", 2000 | 4600 | Single letter valid input |
| 12 | "Tesla", 0 | 5700 | Year boundary condition |