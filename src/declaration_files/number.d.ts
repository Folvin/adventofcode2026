export {};

declare global {
    interface Number {
        appendNumber(n?: number): number;
        replaceDigits(a: number, b: number): number;
        toOctal(): number;
    }
}