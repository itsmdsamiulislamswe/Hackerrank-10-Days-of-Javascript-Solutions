/*
 Title      : Day 0: Hello, World!
 Domain     : Tutorials  (10 Days of JavaScript)
 Auther     : MD Samiul Islam  (itsmdsamiulislamswe)
 Created    : 28 November 2026
*/

/*
 * Create the function factorial here
*/

function factorial(n) {
    let result = 1;
    for (let i = 1; i <= n; i++){
        result *= i;
    }
    return result;
}