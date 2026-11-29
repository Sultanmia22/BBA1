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
export {};
//# sourceMappingURL=solutions.js.map