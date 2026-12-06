"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const const_1 = require("./const");
// part 1
function getTreeCoordinates(dataset) {
    const listOfCoordinates = {};
    dataset.forEach((row, y) => {
        row.forEach((element, x) => {
            if (element === "#") {
                listOfCoordinates[y] = [...(listOfCoordinates[y] ?? []), x];
            }
        });
    });
    return { listOfCoordinates, yPositions: Object.keys(listOfCoordinates).map(Number) };
}
function countSquare(dataset) {
    const { listOfCoordinates, yPositions } = getTreeCoordinates(dataset);
    let squareCount = 0;
    yPositions.forEach((yPos) => listOfCoordinates[yPos]?.forEach((xPos, index, xPosArray) => {
        const remainingSlice = xPosArray.slice(index + 1);
        if (remainingSlice.length) {
            remainingSlice.forEach((secondXPos) => {
                let sideLength = secondXPos - xPos;
                if (listOfCoordinates[yPos + sideLength]?.includes(xPos) && listOfCoordinates[yPos + sideLength]?.includes(secondXPos)) {
                    squareCount += 1;
                }
            });
        }
    }));
    return squareCount;
}
console.log(countSquare(const_1.dataset));
// part 2
function countSquareRotated(dataset) {
    const { listOfCoordinates, yPositions } = getTreeCoordinates(dataset);
    let squareCount = 0;
    //cycle through all keys to iterate the listOfCoordinates
    yPositions.forEach((yPos) => {
        const listOfCoordinatesCopy = JSON.parse(JSON.stringify(listOfCoordinates));
        // remove all the Y that are inferior than the current one, we dont need to check for them
        const YPositionsToRemove = [...yPositions].filter((y) => y < yPos);
        YPositionsToRemove.forEach((key) => {
            delete listOfCoordinatesCopy[key];
        });
        // iterate the listOfCoordinates, and iterate every properties which are arrays
        listOfCoordinates[yPos]?.forEach((xPos) => {
            // we need to create a list of all the points we need to check, considering rotation,
            // we are going to check for every point that is on the same Y or more and every point that has X superior than the current X
            iterateObject(listOfCoordinatesCopy, (rowOfCoordinates, y) => {
                listOfCoordinatesCopy[y] = rowOfCoordinates.filter((v) => v > xPos);
                if (!listOfCoordinatesCopy[y].length) {
                    delete listOfCoordinatesCopy[y];
                }
            });
            // now the listOfCoordinatesCopy has all the point that we need to check as the first side for all our squares
            // check if there is a square with every data in listOfCoordinatesCopy by checking x and y distance and repeating the steps, if they are present, counter + 1
            iterateObject(listOfCoordinatesCopy, (rowOfCoordinates, secondYPos) => {
                rowOfCoordinates.forEach((secondXPos) => {
                    const sideLength = { x: secondXPos - xPos, y: +secondYPos - yPos };
                    if (listOfCoordinates[+yPos + sideLength.x]?.includes(xPos - sideLength.y) &&
                        listOfCoordinates[+secondYPos + sideLength.x]?.includes(secondXPos - sideLength.y)) {
                        squareCount += 1;
                    }
                });
            });
        });
    });
    return squareCount;
}
function iterateObject(objectToIterate, cbFunction) {
    const keys = Object.keys(objectToIterate).map(Number);
    keys.forEach((k) => {
        cbFunction(objectToIterate[k], k);
    });
}
console.log(countSquareRotated(const_1.dataset));
