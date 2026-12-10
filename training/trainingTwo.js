// Soal Interview Leetcode
const soalInterviewOne = function isObjectEmpty(obj) {
  if (Object.keys(obj).length === 0) {
    return console.log(true);
  } else {
    return console.log(false);
  }
};

// soalInterviewOne({});

function compactObject(obj) {
  if (obj === null || typeof obj !== "object") return obj;
  if (Array.isArray(obj)) {
    const result = [];
    for (const item in obj) {
      const cleaned = compactObject(item);
      if (cleaned) result.push(cleaned);
    }
    return result;
  }

  const result = {};
  for (const key in obj) {
    const cleaned = compactObject(obj[key]);
    if (cleaned) result[key] = cleaned;
  }

  return result;
}

// console.log(compactObject([null, 0, false, 1]));
console.log(compactObject({ a: null, b: [false, 1] }));
