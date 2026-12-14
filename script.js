// Array to store search history
const searchHistory = [];

// Class representing a Pokemon
class Pokemon {
    constructor(name, height, weight, image) {
        this.name = name;
        this.height = height;
        this.weight = weight;
        this.image = image;
    }

    // Method
    getInfo() {
        return `
            <h2>${this.name}</h2>
            <img src="${this.image}" width="150">
            <p>Height: ${this.height}</p>
            <p>Weight: ${this.weight}</p>
        `;
    }
}

// Function with parameter and return value
function formatPokemonName(name) {
    return name.toLowerCase().trim();
}

document.getElementById("searchBtn").addEventListener("click", () => {
    const input = document.getElementById("pokemonInput").value;

    // Conditional logic
    if (input === "") {
        alert("Please enter a Pokemon name.");
        return;
    }

    loadPokemon(formatPokemonName(input));
});

async function loadPokemon(name) {
    try {
        const response = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${name}`
        );

        const data = await response.json();

        const pokemon = new Pokemon(
            data.name,
            data.height,
            data.weight,
            data.sprites.front_default
        );

        // Push into array
        searchHistory.push(pokemon.name);

        // Iteration
        let historyText = "";

        for (let i = 0; i < searchHistory.length; i++) {
            historyText += searchHistory[i] + "<br>";
        }

        document.getElementById("result").innerHTML =
            pokemon.getInfo() +
            "<h3>Search History</h3>" +
            historyText;
    } catch (error) {
        document.getElementById("result").innerHTML =
            "<p>Pokemon not found.</p>";
    }
}