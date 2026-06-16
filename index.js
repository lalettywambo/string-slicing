//Process of creating a substring from a portion of a string is called slicing. 
// It is done using the slice() method in JavaScript.

         //EXAMPLE 1
/*const fullName = "Edmond Wambui";

let firstName = fullName.slice(0,6);
let lastName = fullName.slice(7,13);

let firstChar = fullName.slice(0,1);
let lastChar = fullName.slice(-4);


console.log(firstName);
console.log(lastName);
console.log(firstChar);
console.log(lastChar);
*/
     //EXAMPLE  2

const email = "lalettywambo@gmail.com";

let username = email.slice(0, email.indexOf("@"));
let extension = email.slice(email.indexOf("@")+1)

console.log(username);
console.log(extension);

