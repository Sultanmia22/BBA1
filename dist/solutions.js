// Solution 1:
const multiplyValue = (value, multiplier) => {
    return multiplier !== undefined ? value * multiplier : value * 2;
};
multiplyValue(10, 5);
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
processInput("  TypeScript  ");
const formatCoordinate = (input) => {
    const [latitude, longitude, locationName] = input;
    return `Location: ${locationName} (${latitude}, ${longitude})`;
};
formatCoordinate([23.81, 90.41, "Dhaka"]);
// Solution 4: 
const concatenateArrays = (...arrays) => {
    return arrays.flat();
};
concatenateArrays(["a", "b"], ["c", "d"]);
;
const getPopularCourses = (course, minStudents) => {
    const result = course.filter((c) => c.isPublished === true && c.students >= minStudents);
    return result;
};
const courses = [
    { title: "TypeScript Mastery", students: 120, isPublished: true },
    { title: "Draft Course", students: 200, isPublished: false },
    { title: "Basic HTML", students: 45, isPublished: true },
    { title: "Next.js Pro", students: 85, isPublished: true }
];
getPopularCourses(courses, 80);
// solution 6: 
const pluckValues = (items, key) => {
    const result = items.map((item) => item[key]);
    return result;
};
// Solution 7: 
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
// Solution 8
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