/*
    Title      : Day 2: Conditional Statements: Switch
    Auther     : MD Samiul Islam  (itsmdsamiulislamswe)
    Created    : 01 December 2026
*/

function getLetter(s) {
    let letter;
    // Write your code here
    
    switch (s.charAt(0))
        {
            case ( 'a' || 'e' || 'o' || 'i' || 'u'):
                letter = 'A';
                break;
                
            case ('b' || 'c' || 'd' || 'f' || 'g'):
                letter = 'B';
                break;
                
            case ('h' || 'j' || 'k' || 'l' || 'm'):
                letter = 'C';
                break;
                
            default:
                letter = 'D';
                break;
        }
    
    
    return letter;
}

function main() {
    const s = readLine();
    
    console.log(getLetter(s));
}