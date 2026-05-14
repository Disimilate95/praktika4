const fetch = require('node-fetch');

fetch("https://jsonplaceholder.typicode.com/todos/1")
  .then(response => {
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    return response.json();
  })
  .then(data => {
    console.log("Fulfilled:", data);
  })
  .catch(error => {
    console.error("Rejected:", error.message);
  });