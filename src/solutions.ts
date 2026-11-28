// Solution 1:

const multiplyValue  = (value: number, multiplier?: number): number => {
    return multiplier !== undefined ? value * multiplier : value * 2
};

const result = multiplyValue(10, 5);

// console.log(result)


// solution 2:
type TValue = string | number | boolean 
const processInput = (value: TValue): string | number =>{
     if(typeof value === "string"){
        return value.trim().toLowerCase()
     } else if (typeof value === "number") {
        return value * 10
     } else {
        if(value === true) {
            return "Active"
        }else {
            return "Inactive"
        }
     }
}

const result2 = processInput("  TypeScript  ");

// console.log(result2)

