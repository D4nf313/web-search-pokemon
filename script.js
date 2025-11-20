fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
    .then(res => res.json())
    .then(data => {
        const imagen = data.sprites.other["official-artwork"].front_default;
        console.log(imagen);
    });

document.getElementById("buscar").addEventListener("click", () => {
    const nombre = document.getElementById("pokemon").value.toLowerCase();

fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`)
    .then(res => res.json())
    .then(data => {
        const imagen = data.sprites.other["official-artwork"].front_default;
        document.getElementById("imagenPokemon").src = imagen;
    })
    .catch(() => {
        document.getElementById("imagenPokemon").src = "";
        alert("Pokémon no encontrado");
    });
});