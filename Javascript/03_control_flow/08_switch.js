

//The switch statement is used to execute one block of code from multiple options. 
// It compares the value of an expression with each case. When a matching case is found, that block of code executes. If no case matches, the default block executes.

let day = 3;

switch (day) {
    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    case 3:
        console.log("Wednesday");
        break;

    case 4:
        console.log("Thursday");
        break;

    default:
        console.log("Invalid Day");
}

