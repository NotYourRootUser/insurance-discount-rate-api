function calcCarValue({ model, year }) {
  
    // validate year must be a non negative number
  if (typeof year !== "number" || !Number.isFinite(year) || year < 0) {
    throw new Error("there is an error");
  }

  // validate model must be a string (not null) and not empty
  if (typeof model !== "string" || model.trim().length === 0) {
    throw new Error("there is an error");
  }

  // ignore spaces and any other signs keep letters only
  const letters = model.toUpperCase().match(/[A-Z]/g) || [];
  if (letters.length === 0) {
    throw new Error("there is an error");
  }

  // sum A=1 and Z=26
  const sum = letters.reduce((acc, ch) => acc + (ch.charCodeAt(0) - 64), 0);

  return sum * 100 + year;
}

module.exports = { calcCarValue };