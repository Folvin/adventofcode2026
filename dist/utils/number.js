"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
Number.prototype.appendNumber = function (n) {
    if (n) {
        n = Math.abs(n);
        return +`${this}${n}`;
    }
    else {
        return +`${this}`.slice(0, `${this}`.length - 1) || 0;
    }
};
Number.prototype.replaceDigits = function (a, b) {
    return +`${this}`.replaceAll(`${a}`, `${b}`);
};
Number.prototype.toOctal = function () {
    return +this.toString(8);
};
