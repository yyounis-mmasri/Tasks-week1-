// plusSeven: arrow
const plusSeven = (num) => num + 7;

// deepEquals1: arrow + template literals + default param
const deepEquals1 = (a, b, description = '') =>
  a === b
    ? `test passed, ${a} deeply equals ${b}${description}`
    : `test failed ${description}`;

// deepEquals2: arrow + destructuring + default param
const deepEquals2 = ({ expected, actual, description = '' }) =>
  expected === actual
    ? `test passed, ${expected} deeply equals ${actual}${description}`
    : `test failed ${description}`;

// uniqueVals: Set + spread + arrow
const uniqueVals = (arr1, arr2) => {
  const unique = [...new Set([...arr1, ...arr2])];
  unique.forEach((v) => console.log(v));
};

// ===== Tests =====
console.log(deepEquals1(plusSeven(6), 13));
console.log(deepEquals1(plusSeven(6), 13, ': 6 plus 7 should equal 13'));

const obj = { expected: 10, actual: 10 };
const objWithDesc = { expected: 15, actual: 15, description: ': 5 plus 10 should equal 15' };
console.log(deepEquals2(objWithDesc));
console.log(deepEquals2(obj));

const arr1 = [1, 5, 6];
const arr2 = [3, 5, 6];
uniqueVals(arr1, arr2); // 1 5 6 3