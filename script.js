

















  // Variable global para guardar datos del Pokémon
    let pokemonData = null;

    function buscarPokemon() {
      const nombre = document.getElementById('pokemonInput').value.toLowerCase();
      const url = `https://pokeapi.co/api/v2/pokemon/${nombre}`;

      fetch(url)
        .then(function(response) {
          if (!response.ok) {
            throw new Error('Pokémon no encontrado');
          }
          return response.json();
        })
        .then(function(data) {
          // Guardamos los datos en la variable global
          pokemonData = data;

          // Mostramos imagen y nombre en el div resultados
          const resultadosDiv = document.getElementById('resultados');
          resultadosDiv.innerHTML = `
            <h2>${data.name.toUpperCase()}</h2>
            <img src="${data.sprites.front_default}" alt="${data.name}">
          `;
        })
        .catch(function(error) {
          alert("¡Error! Pokémon no encontrado");
          console.error(error);
        });
    }