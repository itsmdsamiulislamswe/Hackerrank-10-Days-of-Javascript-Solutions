/*
    Title      : Day 5: Inheritance
    Auther     : MD Samiul Islam  (itsmdsamiulislamswe)
    Created    : 11 December 2026
*/

/*
 *  Write code that adds an 'area' method to the Rectangle class' prototype
 */
Rectangle.prototype.area = function() {
    return this.w * this.h;
}
/*
 * Create a Square class that inherits from Rectangle and implement its class constructor
 */
class Square extends Rectangle {
    constructor(s) {
        super(s, s);
    }
}