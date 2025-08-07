interface Student {
    name: string,
    age:number,
    email: string,
}
let student : Student = {
    name : "huy",
    age : 19,
    email: "huy@gmail.com"
}
function introduceStudent(student: Student): void {
  console.log(`Tên tôi là ${student.name}, tôi ${student.age} tuổi và email của tôi là ${student.email}.`);
}
introduceStudent(student);