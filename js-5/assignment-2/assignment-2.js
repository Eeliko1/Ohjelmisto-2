"use strict";

const searchForm = document.querySelector("#search-form");

searchForm.addEventListener("submit", async function (evt) {
  evt.preventDefault(); // estetään sivun uudelleenlataus
  const query = document.querySelector("input[name=q]").value;

  try {
    const response = await fetch(`https://api.tvmaze.com/search/shows?q=${query}`);
    if (!response.ok) {
      throw new Error("HTTP-virhe! Tilakoodi: " + response.status);
    }
    const data = await response.json();
    console.log("Haettu data:", data);
  } catch (error) {
    console.error("Virhe datan haussa:", error);
  }
});
