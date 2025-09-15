export default function analyzeArray(numArr: number[]) {
  let total: number = 0;

  const average = getAvg(total, numArr);
  const min = getMin(numArr);
  const max = getMax(numArr);
  const length = getLength(numArr)
  
const obj = {
    average: average,
    min: min,
    max: max,
    length: length,
}

  return obj

 
}

const object = analyzeArray([1, 8, 3, 4, 2, 6]);

object == {
   average: 4,
   min: 1,
   max: 8,
   length: 6
};

function getAvg(total: number, numArr: number[]): number {
  for (let i = 0; i < numArr.length; i++) {
    total += numArr[i];
  }
  const average: number = total / numArr.length;
  return average;
}

function getMin(numArr: number[]): number {
  let smallestNum: number = numArr[0]!;

  for (let i = 0; i < numArr.length; i++) {
    if (numArr[i] < smallestNum) {
      smallestNum = numArr[i];
    } else {
      console.log(
        `${numArr[i]} is not smaller than smallestNum: ${smallestNum}`,
      );
    }
  }
  return smallestNum;
}

function getMax(numArr: number[]): number {
  let biggestNum: number = numArr[0]!;
  for (let i = 0; i < numArr.length; i++) {
    if (numArr[i] > biggestNum) {
      biggestNum = numArr[i];
    } else {
      console.log(
        `${numArr[i]} is not bigger than smallestNum: ${biggestNum}`,
      );
    }
  }
  return biggestNum;
}

function getLength(numArr:number[]):number {
    const length = numArr.length
return length
}

