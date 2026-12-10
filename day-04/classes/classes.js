/*
    Title      : Day 4: Classes
    Auther     : MD Samiul Islam  (itsmdsamiulislamswe)
    Created    : 10 December 2026
*/

class Polygon {
    constructor(lengths) {
        this.lengths = lengths;
    }
    perimeter() {
        return this.lengths.reduce((a, b) => a + b);
    }
}

const rectangle = new Polygon([10, 20, 10, 20]);
const square = new Polygon([10, 10, 10, 10]);
const pentagon = new Polygon([10, 20, 30, 40, 43]);

console.log(rectangle.perimeter());
console.log(square.perimeter());
console.log(pentagon.perimeter());