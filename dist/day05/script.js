"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const dataset = ["[*9]", "[7]", "[0->2]", "[*6]", "[9]", "[oct]", "[bksp]", "[1->9]", "[/3]"];
function isTButtonConvertAToB(button) {
    return !!button && button.includes("->");
}
function isTButtonMathOperation(button) {
    return !!button && (button.startsWith("[/") || button.startsWith("[*"));
}
function isTButtonAppendNumber(button) {
    return !!button && /\[\d\]/.test(button);
}
function pressMicrowaveButton(buttonPressed, currentNumber = 0) {
    let result;
    if (buttonPressed === "[oct]") {
        result = currentNumber.toOctal();
    }
    else if (buttonPressed === "[bksp]") {
        result = currentNumber.appendNumber();
    }
    else if (isTButtonConvertAToB(buttonPressed)) {
        const a = +buttonPressed[1];
        const b = +buttonPressed[4];
        result = currentNumber.replaceDigits(a, b);
    }
    else if (isTButtonMathOperation(buttonPressed)) {
        result = buttonPressed[1] === "*" ? currentNumber * +buttonPressed[2] : Math.trunc(currentNumber / +buttonPressed[2]);
    }
    else if (isTButtonAppendNumber(buttonPressed)) {
        result = currentNumber.appendNumber(+buttonPressed[1]);
    }
    else {
        result = currentNumber;
    }
    return result > 9999 ? currentNumber : result;
}
function result(dataset, maxNumberOfButtonsToPress = 3) {
    const result = new Set();
    let counter = 0;
    function iterateButton(newInteractionResult = [0], buttonsToPress = 1) {
        newInteractionResult.forEach((v) => {
            dataset.forEach((value) => {
                counter = counter + 1;
                const buttonComboResult = pressMicrowaveButton(value, v);
                result.add(buttonComboResult);
            });
        });
        if (buttonsToPress < maxNumberOfButtonsToPress && newInteractionResult.length !== result.size) {
            iterateButton([...result.values()], buttonsToPress + 1);
        }
    }
    iterateButton();
    return result.values().reduce((prev, curr) => prev + curr, 0);
}
console.log(result(dataset));
// part 2
console.log(result(dataset, +Infinity));
