/*
    Title      : Day 01: Functions
    Auther     : MD Samiul Islam  (itsmdsamiulislamswe)
    Created    : 01 December 2026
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

function main() {
    const n = +(readLine());
    
    console.log(factorial(n));
}