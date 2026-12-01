// for fetching the api i gotfrom Frankfurter and putting it through documentation
const Fetching = await fetch("https://api.frankfurter.dev/v2/rate/usd/eur"); 
const Data = await Fetching.json() // Turning it to Json
const Total = 100 * Data.rate // Getting the rates 

// Now we have to format it in a presentable way 
// usig int'l
 
