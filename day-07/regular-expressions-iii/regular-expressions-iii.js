/*
    Title      : Day 7: Regular Expressions III
    Auther     : MD Samiul Islam  (itsmdsamiulislamswe)
    Created    : 11 December 2026
*/

function regexVar() {
    /*
   * Declare a RegExp object variable named 're'
   * It must match ALL occurrences of numbers in a string.
   */

    var re = RegExp("\\d+", "g");

    /*
   * Do not remove the return statement
   */
    return re;
}