//Process of creating a substring from a portion of a string is called slicing. 
// It is done using the slice() method in JavaScript.


const fullName = "Edmond Wambui";

let firstName = fullName.slice(0,6);
let lastName = fullName.slice(7,12);


console.log(firstName);
console.log(lastName);
