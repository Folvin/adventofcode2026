// digits and math symbols that appears on the buttons
type TDigit = "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9";
type TMathOperation = "/" | "*";

// all different type of buttons
type TButtonAppendNumber = `[${TDigit}]`;
type TButtonMathOperation = `[${TMathOperation}${TDigit}]`;
type TButtonConvertAToB = `[${TDigit}->${TDigit}]`;
type TButtonOctal = "[oct]";
type TButtonBackspace = "[bksp]";

// all microwave button toghether
type TMicrowaveButton = TButtonAppendNumber | TButtonMathOperation | TButtonConvertAToB | TButtonOctal | TButtonBackspace;

const dataset: TMicrowaveButton[] = ["[*9]", "[7]", "[0->2]", "[*6]", "[9]", "[oct]", "[bksp]", "[1->9]", "[/3]"];

function isTButtonConvertAToB(button?: TMicrowaveButton): button is TButtonConvertAToB {
  return !!button && button.includes("->");
}

function isTButtonMathOperation(button?: TMicrowaveButton): button is TButtonMathOperation {
  return !!button && (button.startsWith("[/") || button.startsWith("[*"));
}

function isTButtonAppendNumber(button?: TMicrowaveButton): button is TButtonAppendNumber {
  return !!button && /\[\d\]/.test(button);
}

function pressMicrowaveButton(buttonPressed?: TMicrowaveButton, currentNumber: number = 0) {
  let result: number;
  if (buttonPressed === "[oct]") {
    result = currentNumber.toOctal();
  } else if (buttonPressed === "[bksp]") {
    result = currentNumber.appendNumber();
  } else if (isTButtonConvertAToB(buttonPressed)) {
    const a = +buttonPressed[1]!;
    const b = +buttonPressed[4]!;
    result = currentNumber.replaceDigits(a, b);
  } else if (isTButtonMathOperation(buttonPressed)) {
    result = buttonPressed[1] === "*" ? currentNumber * +buttonPressed[2]! : Math.trunc(currentNumber / +buttonPressed[2]!);
  } else if (isTButtonAppendNumber(buttonPressed)) {
    result = currentNumber.appendNumber(+buttonPressed[1]!);
  } else {
    result = currentNumber;
  }
  return result > 9999 ? currentNumber : result;
}

function result(dataset: TMicrowaveButton[], maxNumberOfButtonsToPress: number = 3) {
  const result: Set<number> = new Set();

  let counter = 0;
  function iterateButton(newInteractionResult: number[] = [0], buttonsToPress = 1) {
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
