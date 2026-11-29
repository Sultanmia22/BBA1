

const multiplyValue  = (value: number, multiplier?: number): number => {
    return multiplier !== undefined ? value * multiplier : value * 2
};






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






type TCoordinate = readonly [number, number, string];
const formatCoordinate  = (input: TCoordinate): string => {
    const [latitude, longitude, locationName] = input

    return `Location: ${locationName} (${latitude}, ${longitude})`
};




const concatenateArrays = <T>(...arrays: T[][]): T[] => {
    return arrays.flat()
}





interface Course {
    title: string,
    students: number,
    isPublished: boolean
};

const getPopularCourses = (course: Course[], minStudents: number): Course[] => {
    const result = course.filter((c) => c.isPublished === true && c.students >= minStudents)

    return result
}






const pluckValues = <T, K extends keyof T> (items: T[], key: K): T[K][] => {
    const result = items.map((item) => item[key])
    return result
};


class Employee {
    protected name: string;
    private baseSalary: number;

    constructor(name: string, baseSalary: number) {
        this.name = name,
        this.baseSalary = baseSalary
    };

    getDetails(): string {
        return `Employee: ${this.name}, Base Salary: ${this.baseSalary}`
    }
}

class Manager extends Employee {
    private department : string;

    constructor(name: string, baseSalary: number, department: string){
        super(name, baseSalary)
        this.department = department
    }

    getRoleInfo(): string {
        return `Manager of ${this.department}: ${this.name}`
    }
}



const validateAgeAsync  = (age: number) : Promise<string> => {
    return new Promise ((resolve,reject) => {
        if(age >= 18) {
            setTimeout(() => resolve("Access Granted"),1000)
        }else {
            reject(new Error("Access Denied: Must be 18 or older"))
        }
    });
    
}