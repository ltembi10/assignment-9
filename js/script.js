console.log("script.js loaded");

let endpoint = "https://api.giphy.com/v1/gifs/search?api_key=YOUR_API_KEY&q=dogs&limit=12";

let images = [];

// Select elements
let container = document.querySelector("#gif-container");
let button = document.querySelector("#fetch-btn");
let input = document.querySelector("#search-input");

// Function to fetch images based on search
async function getImages(searchTerm) {
  try {
    let endpoint = `https://api.giphy.com/v1/gifs/search?api_key=YOUR_API_KEY&q=${searchTerm}&limit=12`;

    let response = await fetch(endpoint);
    let data = await response.json();

    images = [];

    data.data.forEach(gif => {
      images.push(gif.images.original.url);
    });

    console.log(images);

  } catch (error) {
    console.error("Error:", error);
  }
}

// Button click event
button.addEventListener("click", async function () {

  let searchTerm = input.value; // get user input
  console.log("Searching for:", searchTerm);

  container.innerHTML = ""; // clear old GIFs

  await getImages(searchTerm); // fetch based on input

  // Display images
  images.forEach(url => {
    container.innerHTML += `
      <img src="${url}" class="col-3 mb-3">
    `;
  });

});