"use strict";

const searchForm = document.querySelector("#search-form");
const results = document.querySelector("#results");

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

    results.innerHTML = ""; // tyhjennetään edelliset tulokset

    for (const tvShow of data) {
      const article = document.createElement("article");

      const h2 = document.createElement("h2");
      h2.innerText = tvShow.show.name;

      const link = document.createElement("a");
      link.href = tvShow.show.url;
      link.target = "_blank";
      link.innerText = tvShow.show.url;

      const img = document.createElement("img");
      img.src = tvShow.show.image?.medium;
      img.alt = tvShow.show.name;

      // summary sisältää valmiiksi HTML:ää (esim. <p>), siksi div eikä p
      const summary = document.createElement("div");
      summary.innerHTML = tvShow.show.summary;

      article.append(h2, link, img, summary);
      results.append(article);
    }
  } catch (error) {
    console.error("Virhe datan haussa:", error);
  }
});
