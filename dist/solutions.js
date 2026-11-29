const multiplyValue = (value, multiplier) => {
    return multiplier !== undefined ? value * multiplier : value * 2;
};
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
const formatCoordinate = (input) => {
    const [latitude, longitude, locationName] = input;
    return `Location: ${locationName} (${latitude}, ${longitude})`;
};
const concatenateArrays = (...arrays) => {
    return arrays.flat();
};
;
const getPopularCourses = (course, minStudents) => {
    const result = course.filter((c) => c.isPublished === true && c.students >= minStudents);
    return result;
};
const pluckValues = (items, key) => {
    const result = items.map((item) => item[key]);
    return result;
};
class Employee {
    name;
    baseSalary;
    constructor(name, baseSalary) {
        this.name = name,
            this.baseSalary = baseSalary;
    }
    ;
    getDetails() {
        return `Employee: ${this.name}, Base Salary: ${this.baseSalary}`;
    }
}
class Manager extends Employee {
    department;
    constructor(name, baseSalary, department) {
        super(name, baseSalary);
        this.department = department;
    }
    getRoleInfo() {
        return `Manager of ${this.department}: ${this.name}`;
    }
}
const validateAgeAsync = (age) => {
    return new Promise((resolve, reject) => {
        if (age >= 18) {
            setTimeout(() => resolve("Access Granted"), 1000);
        }
        else {
            reject(new Error("Access Denied: Must be 18 or older"));
        }
    });
};
export {};
//# sourceMappingURL=solutions.js.map