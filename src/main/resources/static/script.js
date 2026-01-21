const API_BASE_URL = '/api/v1/pokemon';

const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const resultContainer = document.getElementById('result-container');
const errorMessage = document.getElementById('error-message');
const loading = document.getElementById('loading');

// UI Elements to update
const domElements = {
    name: document.getElementById('pokemon-name'),
    id: document.getElementById('pokemon-id'),
    img: document.getElementById('pokemon-img'),
    types: document.getElementById('types-container'),
    height: document.getElementById('pokemon-height'),
    weight: document.getElementById('pokemon-weight'),
    stats: document.getElementById('stats-grid')
};

// Event Listeners
searchBtn.addEventListener('click', handleSearch);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSearch();
});

async function handleSearch() {
    const query = searchInput.value.trim().toLowerCase();
    if (!query) return;

    // Reset UI
    errorMessage.classList.add('hidden');
    resultContainer.classList.add('hidden');
    loading.classList.remove('hidden');

    try {
        const response = await fetch(`${API_BASE_URL}/${query}`);

        if (!response.ok) {
            throw new Error('Pokemon not found');
        }

        const data = await response.json();
        renderPokemon(data);
    } catch (error) {
        showError();
    } finally {
        loading.classList.add('hidden');
    }
}

function renderPokemon(data) {
    // 1. Basic Info
    domElements.name.textContent = data.name;
    domElements.id.textContent = `#${data.id.toString().padStart(3, '0')}`;

    // 2. Image
    const spriteUrl = data.sprites?.other?.dream_world?.front_default
        || data.sprites?.front_default
        || 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/0.png';
    domElements.img.src = spriteUrl;

    // 3. Types
    domElements.types.innerHTML = '';
    const firstType = data.types[0]?.type?.name || 'normal';

    // Update theme color based on first type (Optional: change root var or similar)
    // For now we just use the badges
    data.types.forEach(t => {
        const badge = document.createElement('span');
        badge.className = `type-badge bg-${t.type.name}`;
        badge.textContent = t.type.name;
        domElements.types.appendChild(badge);
    });

    // 4. Measurements
    domElements.height.textContent = `${data.height / 10}m`;
    domElements.weight.textContent = `${data.weight / 10}kg`;

    // 5. Stats
    domElements.stats.innerHTML = '';
    data.stats.forEach(s => {
        const statPercent = Math.min((s.base_stat / 255) * 100, 100);

        const statItem = document.createElement('div');
        statItem.className = 'stat-item';
        statItem.innerHTML = `
            <span class="stat-name">${displayStatName(s.stat.name)}</span>
            <div class="stat-bar-container">
                <div class="stat-bar" style="width: ${statPercent}%; background-color: var(--type-${firstType});"></div>
            </div>
            <span class="stat-value">${s.base_stat}</span>
        `;
        domElements.stats.appendChild(statItem);
    });

    resultContainer.classList.remove('hidden');
}

function showError() {
    errorMessage.classList.remove('hidden');
}

function displayStatName(apiName) {
    const map = {
        'hp': 'HP',
        'attack': 'ATK',
        'defense': 'DEF',
        'special-attack': 'SpA',
        'special-defense': 'SpD',
        'speed': 'SPD'
    };
    return map[apiName] || apiName;
}
