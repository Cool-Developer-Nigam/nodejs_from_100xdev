// Date object in JavaScript


const now=new Date();
// The Date object is used to work with dates and times in JavaScript. It provides various methods to get and set date and time values, as well as to perform operations on them. The above code creates a new Date object representing the current date and time, and then logs it to the console.


console.log(now); // Output: 2024-06-01T12:34:56.789Z (example output, actual output will vary based on the current date and time)

const specificDate=new Date('2024-01-01');
console.log(specificDate); // Output: 2024-01-01T00:00:00.000Z

const year=now.getFullYear();
const month=now.getMonth() + 1; // Months are zero-based, so we add 1
const day=now.getDate();
console.log(`Current date: ${year}-${month}-${day}`); // Output: Current date: 2024-6-1 (example output, actual output will vary based on the current date)