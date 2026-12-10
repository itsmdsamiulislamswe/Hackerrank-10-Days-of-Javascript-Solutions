/*
    Title      : Day 4: Create a Rectangle Object
    Auther     : MD Samiul Islam  (itsmdsamiulislamswe)
    Created    : 10 December 2026
*/

function Rectangle(a, b) {
    this.length = a;
    this.width = b;
    this.perimeter = (a + b) * 2;
    this.area = a * b;
}

function main() {
    const a = +(readLine());
    const b = +(readLine());
    
    const rec = new Rectangle(a, b);
    
    console.log(rec.length);
    console.log(rec.width);
    console.log(rec.perimeter);
    console.log(rec.area);
}