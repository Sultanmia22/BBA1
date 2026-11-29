// Solution 1:

const multiplyValue  = (value: number, multiplier?: number): number => {
    return multiplier !== undefined ? value * multiplier : value * 2
};

 multiplyValue(10, 5);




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

 processInput("  TypeScript  ");



// solution 3: 
type TCoordinate = readonly [number, number, string];
const formatCoordinate  = (input: TCoordinate): string => {
    const [latitude, longitude, locationName] = input

    return `Location: ${locationName} (${latitude}, ${longitude})`
};

formatCoordinate([23.81, 90.41, "Dhaka"]);


// Solution 4: 
const concatenateArrays = <T>(...arrays: T[][]): T[] => {
    return arrays.flat()
}

concatenateArrays(["a", "b"], ["c", "d"]);


// Solution 5: 
interface Course {
    title: string,
    students: number,
    isPublished: boolean
};

const getPopularCourses = (course: Course[], minStudents: number): Course[] => {
    const result = course.filter((c) => c.isPublished === true && c.students >= minStudents)

    return result
}

const courses = [
  { title: "TypeScript Mastery", students: 120, isPublished: true },
  { title: "Draft Course", students: 200, isPublished: false },
  { title: "Basic HTML", students: 45, isPublished: true },
  { title: "Next.js Pro", students: 85, isPublished: true }
];

getPopularCourses(courses, 80)


// solution 6: 
const pluckValues = <T, K extends keyof T> (items: T[], key: K): T[K][] => {
    const result = items.map((item) => item[key])
    return result
};

