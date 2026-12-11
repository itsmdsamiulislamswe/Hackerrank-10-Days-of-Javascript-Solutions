/*
    Title      : Day 7: Regular Expressions I
    Auther     : MD Samiul Islam  (itsmdsamiulislamswe)
    Created    : 11 December 2026
*/

function regexVar() {
    /*
     * Declare a RegExp object variable named 're'
     * It must match a string that starts and ends with the same vowel (i.e., {a, e, i, o, u})
     */
    
    var re = RegExp(/^([aeiou]).*\1$/);
    
    /*
     * Do not remove the return statement
     */
    return re;
}