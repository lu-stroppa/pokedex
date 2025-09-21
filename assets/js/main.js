 localStorage.clear();

// ====================== Referências do DOM ======================
const pokemonList = document.getElementById('pokemonList');
const loadingMessage = document.getElementById('loadingMessage');
const typeFilter = document.getElementById('typeFilter');
const modal = document.getElementById('pokemonModal');
const modalBody = document.getElementById('modalBody'); 
const modalClose = document.querySelector('.modal .close');

// ====================== Configuração ======================
const maxRecords = 151;
const limit = 10;
let offset = 0;
let allPokemons = [];

// ====================== Funções ======================

// Cria os cards de Pokémon e adiciona no DOM
function showPokemons(pokemons) {
    const fragment = document.createDocumentFragment();

    pokemons.forEach(pokemon => {
        const li = document.createElement('li');
        li.className = `pokemon ${pokemon.type}`;
        li.dataset.number = pokemon.number;

        li.innerHTML = `
            <span class="number">#${pokemon.number}</span>
            <span class="name">${pokemon.name}</span>
            <div class="detail">
                <ol class="types">
                    ${pokemon.types.map(type => `<li class="type ${type}">${type}</li>`).join('')}
                </ol>
                <img src="${pokemon.photo}" alt="Imagem de ${pokemon.name}" loading="lazy">
            </div>
        `;

        li.classList.add('loaded');
        fragment.appendChild(li);
    });

    pokemonList.appendChild(fragment);
}

// Carrega Pokémon da API
function loadPokemonItens(offset, limit) {
    loadingMessage.style.display = 'block';

    pokeApi.getPokemons(offset, limit).then(pokemons => {
        allPokemons = allPokemons.concat(pokemons);
        localStorage.setItem('cachedPokemons', JSON.stringify(allPokemons));
        showPokemons(pokemons);
    }).finally(() => {
        loadingMessage.style.display = 'none';
    });
}

// Filtra Pokémon por tipo
function filterByType(type) {
    pokemonList.innerHTML = '';
    if (type === 'all') {
        showPokemons(allPokemons);
    } else {
        const filtered = allPokemons.filter(p => p.types.includes(type));
        showPokemons(filtered);
    }
}

// ====================== Modal ======================
function showModal(pokemon) {
    modalBody.innerHTML = `
        <h2>${pokemon.name} (#${pokemon.number})</h2>
        <img src="${pokemon.photo}" alt="${pokemon.name}">
        <p>Tipos: ${pokemon.types.join(', ')}</p>
        <p>Altura: ${pokemon.height || '-'} | Peso: ${pokemon.weight || '-'}</p>
        <p>Habilidades: ${pokemon.abilities?.join(', ') || '-'}</p>
    `;
    modal.classList.add('show');
}

function closeModal() {
    modal.classList.remove('show');
}

modalClose.addEventListener('click', closeModal);
window.addEventListener('click', e => { if (e.target === modal) closeModal(); });

// ====================== Eventos ======================
typeFilter.addEventListener('change', e => filterByType(e.target.value));

pokemonList.addEventListener('click', e => {
    const li = e.target.closest('.pokemon');
    if (!li) return;

    const number = Number(li.dataset.number);
    const pokemon = allPokemons.find(p => p.number === number);
    if (pokemon) showModal(pokemon);
});

window.addEventListener('scroll', () => {
    if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 200) {
        if (offset < maxRecords) {
            offset += limit;
            const nextLimit = (offset + limit > maxRecords) ? maxRecords - offset : limit;
            loadPokemonItens(offset, nextLimit);
        }
    }
});

// ====================== Inicialização ======================
const cached = localStorage.getItem('cachedPokemons');
if (cached) {
    allPokemons = JSON.parse(cached);
    showPokemons(allPokemons);
    offset = allPokemons.length;
}

if (allPokemons.length === 0) {
    loadPokemonItens(offset, limit);
}