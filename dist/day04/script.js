"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const const_1 = require("./const");
// part 1
/**
 * it gives the length of the shortest combination for the inserted barcode
 * @param barcode the barcode from which to get the length of the shortest combination
 * @returns the length of the shortest combination
 */
function getShortestCombination(barcode) {
    const barcodeWithoutQuestionMark = barcode.replaceAll("?", ""); // needed for the minimum number from which to start
    for (const element of barcodeWithoutQuestionMark) {
        if (!const_1.colorCharacters.includes(element)) {
            throw new Error(`invalid barcode! found the letter '${element}', the barcode is '${barcode}'.`); // throws an error if the barcode has an invalid letter
        }
    }
    let minimumNumber = new Set(barcodeWithoutQuestionMark).size || 1; // this is the minimum number from which to start trying the combinations
    for (let counter = minimumNumber; counter < barcode.length + 1; counter++) {
        const matrix = createMatrixFromString(barcode, counter);
        try {
            // a reduce that compress all the matrix to a single array of single letters, if its not possible to do so (because there is already another letter) then throws an error and catch it to start a new iteration of the for (basically a continue)
            const result = matrix.reduce((previous, current) => {
                let newValue = [...previous];
                current.forEach((value, index) => {
                    if (const_1.colorCharacters.includes(value)) {
                        if (["?", value].includes(newValue[index])) {
                            newValue[index] = value;
                        }
                        else {
                            throw `the barcode '${barcode}' cannot be printed with only '${counter}' character, retrying with '${counter + 1}'...`;
                        }
                    }
                });
                return newValue;
            }, new Array(counter).fill("?"));
            return result.length;
        }
        catch (e) {
            // this is just a continue for the for cycle
        }
    }
    throw new Error(`something went wrong, barcode inserted is: ${barcode}.`); // it should never go here
}
/**
 * it creates a matrix of letters of a specific length from a string, for example if your argument are 'abcdefgh' and 4 you will have [['a', 'b', 'c', 'd'], ['e', 'f', 'g', 'h']]
 * @param stringToParse the string you want to create a matrix from
 * @param length the length that every inner array must have
 * @returns a matrix of letters
 */
function createMatrixFromString(stringToParse, length) {
    const charactersArray = stringToParse.split("");
    let matrix = [];
    for (let index = 0; index < charactersArray.length; index += length) {
        let slice = charactersArray.slice(index, length + index);
        if (slice.length < length) {
            const oldLength = slice.length;
            slice.length = length;
            // il mio corpo è sulla linea adesso
            slice = slice.fill("?", oldLength);
        }
        matrix.push(slice);
    }
    return matrix;
}
function result(dataset) {
    // sum all the length of the shortest combinations of all the barcodes
    const result = dataset.reduce((previous, current) => previous + getShortestCombination(current), 0);
    return result;
}
console.log(result(const_1.dataset));
// part 2
const giantLongBarcode = const_1.dataset.reduce((previous, current) => previous + current, "");
console.log(getShortestCombination(giantLongBarcode));
