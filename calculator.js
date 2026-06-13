function calculator(operator, num1, num2) {
    let result;
    if (operator == "+") {
        result=num1 + num2
    }
    else if (operator == "-") {
        result=num1 - num2
    }
    else if (operator == "*") {
        result=num1*num2
    }
    else if (operator == "/") {
        if (num2 != 0) {
            result=num1 / num2
        }
        else {
            console.log("error")
            return;
        }
    }
    else {
        console.log("invaild operator")
        return;
    }
    return result;
}
console.log(calculator("+", 10, 5))
console.log(calculator("-", 10, 5))
console.log(calculator("/", 10, 5))
console.log(calculator("*", 10, 5))