"use strict";
// API Card
// API Name: PokeAPI
// Base URL: https://pokeapi.co/api/v2
// Endpoint used: https://pokeapi.co/api/v2/pokemon/pikachu
// HTTP method: GET
// Status code seen: 200
// Fields used: id, name, height, weight
// Relevance: (why it fits the project theme)
const searchForm = document.getElementById("searchForm");
const queryInput = document.getElementById("queryInput");
const searchBtn = document.getElementById("searchBtn");
const statusEl = document.getElementById("status");
const resultsEl = document.getElementById("results");
// Generic helper - works with any type T
async function getJSON(url) {
    // Create an AbortController for the request timeout
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000); // 5000 ms
    try {
        const response = await fetch(url, { signal: controller.signal });
        // fetch() does NOT reject on 404/500 - we must check ok!
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error("Pokémon not found (404)");
            }
            throw new Error(`HTTP ${response.status}`);
        }
        return (await response.json());
    }
    finally {
        clearTimeout(timer);
    }
}
// Display the current status message (Loading / Loaded / No results / Error)
function setStatus(text) {
    statusEl.textContent = text;
}
// Create a DOM card for one result item
// IMPORTANT: use createElement + textContent, NOT innerHTML with API data
function createCard(item) {
    const card = document.createElement("div");
    card.className = "card";
    const title = document.createElement("h3");
    title.textContent = `#${item.id} ${item.name}`; // main fields
    const detail = document.createElement("p");
    detail.textContent = `Height: ${item.height} | Weight: ${item.weight}`; // secondary fields
    card.appendChild(title);
    card.appendChild(detail);
    return card;
}
// Render an array of items into the results area
function render(items) {
    resultsEl.innerHTML = ""; // OK: clearing our own container
    if (items.length === 0) {
        setStatus("No results found.");
        return;
    }
    items.forEach((item) => resultsEl.appendChild(createCard(item)));
    setStatus(`Loaded ${items.length} result(s).`);
}
// Build the request URL with the search parameter (PokéAPI requires lowercase path parameter)
function buildURL(query) {
    const BASE_URL = "https://pokeapi.co/api/v2/pokemon";
    return `${BASE_URL}/${encodeURIComponent(query.toLowerCase())}`;
}
async function search() {
    const query = queryInput.value.trim();
    if (!query) {
        setStatus("Please enter a search term.");
        return;
    }
    // Disable the button while the request is in progress
    searchBtn.disabled = true;
    setStatus("Loading...");
    resultsEl.innerHTML = "";
    try {
        const data = await getJSON(buildURL(query));
        // PokéAPI returns a single Pokemon object, so wrap it in an array for render()
        const items = data ? [data] : [];
        render(items);
        // Save the last search term (Step 8)
        localStorage.setItem("lastQuery", query);
    }
    catch (err) {
        const msg = err instanceof Error ? err.message : "Unknown error";
        setStatus(`Load failed: ${msg}`);
    }
    finally {
        searchBtn.disabled = false; // re-enable the button
    }
}
searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    search();
});
// On page load, restore the previously saved search query
window.addEventListener("DOMContentLoaded", () => {
    const lastQuery = localStorage.getItem("lastQuery");
    if (lastQuery) {
        queryInput.value = lastQuery;
        // Optional: trigger the search automatically
        // search();
    }
});
