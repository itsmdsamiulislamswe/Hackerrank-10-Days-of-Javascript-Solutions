/*
    Title      : Day 6: Bitwise Operators
    Auther     : MD Samiul Islam  (itsmdsamiulislamswe)
    Created    : 11 December 2026
*/

function getMaxLessThanK(n, k) {
    return ((k | k - 1) > n) ? (k - 2) : (k - 1)
}
