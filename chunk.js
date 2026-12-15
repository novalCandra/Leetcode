function chunk(arr, size) {
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

const data = [1, 2, 3, 4, 5];
const resultData = chunk(data, 1);
