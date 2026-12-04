function calculate()  {

    // DATA ACQUISITION

    let num1 = document.getElementById("num1");
    let val1 = parseFloat(num1.value);
    console.log("Val1: " + val1)

    let num2 = document.getElementById("num2");
    let val2 = parseFloat(num2.value);
    console.log("Val2: " + val2)

    let operator = document.getElementById("op");
    let op = operator.value;
    console.log(op);

    let resultElem = document.getElementById("result");
    console.log("Result: " + resultElem);

    let finalResult = 0;


    // CONDITIONAL CALCULATION

    if (op == "+") {
        finalResult = val1 + val2;

    } else if (op == "-") {
        finalResult = val1 - val2;

    } else if (op == "*") {
        finalResult = val1 * val2;

    } else if (op == "/") {
        finalResult = val1 / val2;

    } else {
        finalResult = "Not Supported Operator.";
    }

    console.log(finalResult);


    // PRINTING OUT
    resultElem.append(finalResult);

}