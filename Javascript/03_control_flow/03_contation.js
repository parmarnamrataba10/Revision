


//The break statement is used to immediately stop (terminate) the execution of a loop or switch statement//

let student = ["nairobi", "denver", "tokyo", "berlin", "moscow", "helsinki", "oslo", "rio"];

for (let i = 0; i < student.length; i++) {

    console.log(student[i]);

    if (i === 3) {

        console.log("found", student[i])
        break;
    }
}
       