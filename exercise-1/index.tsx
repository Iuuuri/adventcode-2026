import data from './array.json';

const dataArray: number[] = data;
dataArray.sort((a, b) => a - b);

const numbersAmountUsed: { id: number; amount: number }[] = [];

dataArray.forEach((number) => {
  const existingNumber = numbersAmountUsed.find((item) => item.id === number);
  if (existingNumber) {
    existingNumber.amount++;
  } else {
    numbersAmountUsed.push({ id: number, amount: 1 });
  }
});

numbersAmountUsed.sort((a, b) => b.amount - a.amount);
console.log('Numbers amount used sorted ascending:', numbersAmountUsed);

const threeMostUsedNumbers = numbersAmountUsed.slice(0, 3).map((item) => item.id);
console.log('Three most used numbers:', threeMostUsedNumbers);

const multiplyMostUsedIds = threeMostUsedNumbers.reduce((acc, curr) => acc * curr, 1);
console.log('Multiplication of the three most used numbers:', multiplyMostUsedIds);

numbersAmountUsed.sort((a, b) => a.amount - b.amount);
console.log('Numbers amount used sorted descending:', numbersAmountUsed);

const threeLeastUsedNumbers = numbersAmountUsed.slice(0, 3).map((item) => item.id);
console.log('Three least used numbers:', threeLeastUsedNumbers);

const multiplyLeastUsedIds = threeLeastUsedNumbers.reduce((acc, curr) => acc * curr, 1);
console.log('Multiplication of the three least used numbers:', multiplyLeastUsedIds);
