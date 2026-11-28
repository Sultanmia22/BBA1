// Solution 1:

const multiplyValue  = (value: number, multiplier?: number): number => {
    return multiplier !== undefined ? value * multiplier : value * 2
};

const result = multiplyValue(10, 5);

console.log(result)