/*
    Title      : Day 05: Arrow Functions
    Auther     : MD Samiul Islam  (itsmdsamiulislamswe)
    Created    : 11 December 2026
*/

function modifyArray(nums) {
    const func = nums.map((num) => {
        if (num % 2 == 0) {return 2 * num;}
        else {return 3 * num;}
    });
    return func;
}