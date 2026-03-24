const bookShelf = [
    ["Dungeon Crawler Carl", "Project Hail Mary", "Twilight"],
    ["Dire Bound", "The Grace Year", "Winter"],
    ["Jinx", "This Inevitable Ruin", "World After"]
];
console.log(bookShelf[0][0]); // This will print "Dungeon Crawler Carl" to the console, which is the first book in the first array of the bookShelf array.
console.log(bookShelf[0][1]); // This will print "Project Hail Mary" to the console, which is the second book in the first array of the bookShelf array.
console.log(bookShelf[0][2]); // This will print "Twilight" to the console, which is the third book in the first array of the bookShelf array.
console.log(bookShelf[1][0]); // This will print "Dire Bound" to the console, which is the first book in the second array of the bookShelf array.
console.log(bookShelf[1][1]); // This will print "The Grace Year" to the console, which is the second book in the second array of the bookShelf array.
console.log(bookShelf[1][2]); // This will print "Winter" to the console, which is the third book in the second array of the bookShelf array.
console.log(bookShelf[2][0]); // This will print "Jinx" to the console, which is the first book in the third array of the bookShelf array.
console.log(bookShelf[2][1]); // This will print "This Inevitable Ruin" to the console, which is the second book in the third array of the bookShelf array.
console.log(bookShelf[2][2]); // This will print "Sentinel" to the console, which is the third book in the third array of the bookShelf array.

for (let row = 0; row < bookShelf.length; row++) {
    for (let item = 0; item < bookShelf[row].length; item++) {
        console.log(bookShelf[row][item]); // This will print each book in the bookShelf array to the console, one by one, by iterating through each row and column of the nested arrays.
    }
}    
let row = 1;
for (let item = 0; item < bookShelf[row].length; item++) 
    console.log(bookShelf[row][item]); // This will print each book in the second array of the bookShelf array to the console, one by one, by iterating through the columns of the second row of the nested arrays.