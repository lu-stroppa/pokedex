/**
 * Objeto para interagir com a PokeAPI
 */
const pokeApi = {};

/**
 * Converte dados detalhados da API em um objeto Pokémon
 * usando sprites animados da geração V (Black/White)
 * @param {Object} pokeDetail - Dados da API
 * @returns {Pokemon} - Objeto Pokémon
 */
function convertPokeApiDetailToPokemonAnimated(pokeDetail) {
    const pokemon = new Pokemon();

    // Número e nome
    pokemon.number = pokeDetail.id;
    pokemon.name = pokeDetail.name;

    // Tipos
    const types = pokeDetail.types.map(slot => slot.type.name);
    pokemon.types = types;
    pokemon.type = types[0];

    // Sprites animados (fallback para front_default)
    pokemon.photo =
        pokeDetail.sprites?.versions?.['generation-v']?.['black-white']?.animated?.front_default
        || pokeDetail.sprites?.front_default
        || '';

    // Altura e peso convertidos
    pokemon.height = pokeDetail.height / 10;
    pokemon.weight = pokeDetail.weight / 10;

    // Habilidades
    pokemon.abilities = pokeDetail.abilities.map(a => a.ability.name);

    return pokemon;
}

/**
 * Busca detalhes de um Pokémon
 * @param {Object} pokemon - Objeto com URL
 * @returns {Promise<Pokemon>} - Promise com Pokémon
 */
pokeApi.getPokemonDetail = (pokemon) => {
    return fetch(pokemon.url)
        .then(res => res.json())
        .then(convertPokeApiDetailToPokemonAnimated)
        .catch(err => {
            console.error("Erro ao carregar Pokémon:", err);
            return null;
        });
};

/**
 * Busca vários Pokémon com detalhes
 * @param {number} offset - Posição inicial
 * @param {number} limit - Quantidade a buscar
 * @returns {Promise<Pokemon[]>} - Array de Pokémon
 */
pokeApi.getPokemons = (offset = 0, limit = 5) => {
    const maxFirstGen = 151;
    const adjustedLimit = (offset + limit > maxFirstGen) ? maxFirstGen - offset : limit;
    const url = `https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${adjustedLimit}`;

    return fetch(url)
        .then(res => res.json())
        .then(body => body.results)
        .then(pokemons => pokemons.map(pokeApi.getPokemonDetail))
        .then(details => Promise.all(details))
        .then(pokemonsDetails => pokemonsDetails.filter(p => p !== null))
        .catch(err => {
            console.error("Erro ao carregar Pokémon:", err);
            return [];
        });
};