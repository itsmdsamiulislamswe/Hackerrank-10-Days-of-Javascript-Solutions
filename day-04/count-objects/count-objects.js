/*
    Title      : Day 4: Count Objects
    Auther     : MD Samiul Islam  (itsmdsamiulislamswe)
    Created    : 10 December 2026
*/

function getCount(objects) {
    
    var count = 0;
    for (var i = 0; i < objects.length; ++i) {
        
        if (objects[i].x == objects[i].y) {
            ++count;
        }
    }
    return count;
}
