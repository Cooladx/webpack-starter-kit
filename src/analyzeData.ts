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



function getAvg(total: number, numArr: number[]): number {
  for (let i = 0; i < numArr.length; i++) {
    total += numArr[i] as number;
  }
  const average: number = total / numArr.length;
  return average;
}

function getMin(numArr: number[]): number | null{
  if (numArr.length === 0) {
  return null;
}
  let smallestNum: number = numArr[0] as number;

  for (let i = 0; i < numArr.length; i++) {
    
    if (numArr[i] as number < smallestNum) {
      smallestNum = numArr[i] as number;
    } else {
      console.log(
        `${numArr[i]} is not smaller than smallestNum: ${smallestNum}`,
      );
    }
  }
  return smallestNum;
}

function getMax(numArr: number[]): number | null {
  let biggestNum: number = numArr[0] as number;
  for (let i = 0; i < numArr.length; i++) {
    if (numArr[i] as number > biggestNum) {
      biggestNum = numArr[i] as number;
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

