document.addEventListener("DOMContentLoaded", function () {
  updateFavoritesList();
});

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
            <h4>${data.name.toUpperCase()}</h4>
            <img src="${data.sprites.front_default}" alt="${data.name}">
            <div class="container">
    <div id="pokemonSeleccionado" class="row g-4"></div>
    <button id="btn-favoritos"  class="btn btn-primary mt-3">Agregar a Favoritos</button></br></br></br></br>
</div>
          `;

      document
        .getElementById("btn-favoritos")
        .addEventListener("click", function (event) {
          event.preventDefault();
          console.log(23123);
          saveFavorite();
          updateFavoritesList();
        });
    })
    .catch(function (error) {
      alert("¡Error! Pokémon no encontrado");
      console.error(error);
    });
}
//Función guardar favoritos
function saveFavorite() {
  console.log(23);
  if (!pokemonData) {
    alert("Ingresa un Pokémon para guardar.");
    return;
  }
  //guardar favoritos
  let favoritos = JSON.parse(localStorage.getItem("favorites")) || [];
  // verificar que no este repetido
  const exists = favoritos.some((poke) => poke.id === pokemonData.id);

  if (exists) {
    alert("Este Pokémon ya está en favoritos.");
    return;
  } else {
    btnEliminar();
    // añadir al array
    favoritos.push(pokemonData);
    //guardar array en localStorage
    localStorage.setItem("favorites", JSON.stringify(favoritos));
    //actualizar
    updateFavoritesList();
    alert("Pokémon guardado en favoritos");
  }
}

function updateFavoritesList() {
  let favoritos = JSON.parse(localStorage.getItem("favorites")) || [];
  const contenedor = document.getElementById("pokemonFavorito");
  contenedor.innerHTML = ""; // Limpiar contenedor

  favoritos.forEach((pokemon) => {
    contenedor.innerHTML += `
            <div class="col-md-3 col-sm-4 col-6 mb-3">
                <div class="card text-center h-100">
                    <div class="card-body">
                        <h6 class="card-title">${pokemon.name.toUpperCase()}</h6>
                        <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}" class="img-fluid" style="max-width: 100px;">
                    </div>
                </div>
            </div>
        `;
  });
}

function btnEliminar() {
  const eliminar = document.getElementById("btn-eliminar");
  eliminar.innerHTML = `
      <button id="eliminar"  class="btn btn-primary">Eliminar</button>

  `;

  document
    .getElementById("eliminar")
    .addEventListener("click", function (event) {
      event.preventDefault();
      localStorage.removeItem("favorites");
      location.reload(); 
    });
}
