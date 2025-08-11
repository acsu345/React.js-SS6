class Student2 {
    private id: number;
    private name: string;
    constructor(id: number, name: string) {
        this.id = id;
        this.name = name;
    }
    getId(): number {
        return this.id;
    }
    getName(): string {
        return this.name;
    }
    setName(newName: string): void {
        this.name = newName;
    }
}
let allStudents1: Student2[] = [];
class Classroom1 {
    private students: Student2[] = [];
    showStudents(): void {
        if (this.students.length === 0) {
            return;
        }
        this.students.forEach(s => {
            console.log(`ID: ${s.getId()}, Name: ${s.getName()}`);
        });
    }
    addStudent(student: Student2): void {
        this.students.push(student);
    }
    filterStudent(id: number): Student2[] {
        return this.students.filter(s => s.getId() === id);
    }
    addStudentInClass(id: number): void {
        const index = allStudents1.findIndex(s => s.getId() === id);
        if (index !== -1) {
            this.students.push(allStudents1[index]);
            allStudents1.splice(index, 1);
        } else {
            console.log(`Không tìm thấy học sinh`);
        }
    }
    removeStudent(id: number): void {
        const index = this.students.findIndex(stu => stu.getId() === id);
        if (index !== -1) {
            allStudents1.push(this.students[index]);
            this.students.splice(index, 1);
        } else {
            console.log(`Không tìm thấy học sinh`);
        }
    }

    editStudent(id: number, newName: string): void {
        const student = this.students.find(stu => stu.getId() === id);
        if (student) {
            student.setName(newName);
        } else {
            console.log(`Không tìm thấy học sinh`);
        }
    }
}
allStudents1.push(new Student2(1, "An"));
allStudents1.push(new Student2(2, "Bình"));
allStudents1.push(new Student2(3, "Chi"));
allStudents1.push(new Student2(4, "Dũng"));
allStudents1.push(new Student2(5, "Hà"));
allStudents1.push(new Student2(6, "Lan"));
const classA = new Classroom1();
const classB = new Classroom1();
classA.addStudentInClass(1);
classA.addStudentInClass(2);
classA.addStudentInClass(3);
classB.addStudentInClass(4);
classB.addStudentInClass(5);
classB.addStudentInClass(6);
console.log("\nLớp 1:");
classA.showStudents();
console.log("\nLớp 2:");
classB.showStudents();
classA.removeStudent(2);
classA.editStudent(3, "Châu Anh");
classA.showStudents();
