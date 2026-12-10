/*
    Title      : Day 3: Throw
    Auther     : MD Samiul Islam  (itsmdsamiulislamswe)
    Created    : 01 December 2026
*/

function isPositive(a) {
    if (a > 0)
        {
            return "YES";
        }
    else if (a === 0)
        {
            throw new Error("Zero Error");
        }
    else if (a < 0)
        {
            throw new Error("Negative Error");
        }
}

function main() {
    const n = +(readLine());
    
    for (let i = 0; i < n; i++) {
        const a = +(readLine());
    
        try {
            console.log(isPositive(a));
        } catch (e) {
            console.log(e.message);
        }
    }
}