/* NAME: Shaina Dawson
DATE: 03/09/2026
ASSIGNMENT: CE02 Story Time
*/

// Initial alert pop up telling the user what to do
alert("You will answer a few questions to generate your short story.");

//Name text field pop up prompt
let name = prompt("Enter a name:");

//Color text field pop up prompt
let color = prompt("Enter a color:");

//Number text field pop up prompt
let number = prompt("Enter a number:");

//Movie text field pop up prompt
let movie = prompt("What is your favorite movie?");

//Animal text field pop up prompt
let animal = prompt("Enter a type of animal:");

//Adjective text field pop up prompt
let adjective = prompt("Enter an adjective:");

//Alert pop up informing the user that their story is ready
alert("Your story is ready! Check the console.");

/* This is using the let variable along with concatenation to combine the variables with text to form a string for the actual story to print out in the console once all prompts are answered */

console.log(name + " saw a " + color + " " + animal + " at the zoo.");

console.log("There were " + number + " people watching it.");

console.log("It felt like a scene from the movie " + movie + ".");

console.log("Everyone thought it was very " + adjective + ".");
