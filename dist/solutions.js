// Solution 1:
const multiplyValue = (value, multiplier) => {
    return multiplier !== undefined ? value * multiplier : value * 2;
};
const result = multiplyValue(10, 5);
const processInput = (value) => {
    if (typeof value === "string") {
        return value.trim().toLowerCase();
    }
    else if (typeof value === "number") {
        return value * 10;
    }
    else {
        if (value === true) {
            return "Active";
        }
        else {
            return "Inactive";
        }
    }
};
const result2 = processInput("  TypeScript  ");
export {};
// console.log(result2)
//# sourceMappingURL=solutions.js.map