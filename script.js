document
  .getElementById("search-btn")
  .addEventListener("click", function (event) {
    event.preventDefault(); 
    buscarPokemon();
  });

let pokemonData = null;

function buscarPokemon() {
  const nombre = document.getElementById("pokemonInput").value.toLowerCase();
  const url = `https://pokeapi.co/api/v2/pokemon/${nombre}`;

  fetch(url)
    .then(function (response) {
      if (!response.ok) {
        throw new Error("Pokémon no encontrado");
      }
      return response.json();
    })
    .then(function (data) {
      pokemonData = data;

      const resultadosDiv = document.getElementById("resultados");
      resultadosDiv.innerHTML = `
            <h2>${data.name.toUpperCase()}</h2>
            <img src="${data.sprites.front_default}" alt="${data.name}">
          `;
    })
    .catch(function (error) {
      alert("¡Error! Pokémon no encontrado");
      console.error(error);
    });
}
//Función guardar favoritos
function saveFavorite() {
    if (!pokemonData) {
        alert("Ingresa un Pokémon para guardar.");
        return;
    }
    //guardar favoritos
    let favoritos = JSON.parse(localStorage.getItem("favorites")) || [];
    // verificar que no este repetido
    const exists = favoritos.some(poke => poke.id === pokemonData.id);

    if (exists) {
        alert("Este Pokémon ya está en favoritos.");
        return;
    } else {
        // añadir al array
        favoritos.push(pokemonData);
        //guardar array en localStorage
        localStorage.setItem("favorites", JSON.stringify(favoritos));
        //actualizar
        updateFavoritesList();
        alert("Pokémon guardado en favoritos");
    }
}
