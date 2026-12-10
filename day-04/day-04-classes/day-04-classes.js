/*
 Title      : Day 3: Try, Catch, and Finally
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
