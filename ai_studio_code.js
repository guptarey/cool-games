let gamesData = [];

const gamesGrid = document.getElementById('games-grid');
const searchInput = document.getElementById('search-input');
const modal = document.getElementById('game-modal');
const closeModal = document.getElementById('close-modal');
const modalTitle = document.getElementById('modal-title');
const iframeContainer = document.getElementById('iframe-container');
const fullscreenBtn = document.getElementById('fullscreen-btn');

// Fetch the game data from games.json
async function loadGames() {
    try {
        const response = await fetch('games.json');
        if (!response.ok) {
            throw new Error('Could not access database.');
        }
        gamesData = await response.json();
        renderGames(gamesData);
    } catch (error) {
        console.error('Error fetching games:', error);
        gamesGrid.innerHTML = '<p class="error-msg">Unable to load games. Ensure you are running this page from a web server environment.</p>';
    }
}

// Generate list of game cards in the grid
function renderGames(games) {
    gamesGrid.innerHTML = '';
    
    if (games.length === 0) {
        gamesGrid.innerHTML = '<p class="no-results">No matches found for your search.</p>';
        return;
    }

    games.forEach(game => {
        const card = document.createElement('div');
        card.classList.add('game-card');
        card.innerHTML = `
            <img src="${game.thumbnail}" alt="${game.title}" loading="lazy">
            <div class="game-card-info">
                <h3>${game.title}</h3>
                <p>${game.description}</p>
            </div>
        `;
        
        card.addEventListener('click', () => openGame(game));
        gamesGrid.appendChild(card);
    });
}

// Search bar input filter
searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filteredGames = gamesData.filter(game => 
        game.title.toLowerCase().includes(searchTerm) || 
        game.description.toLowerCase().includes(searchTerm)
    );
    renderGames(filteredGames);
});

// Launch game in the modal
function openGame(game) {
    modalTitle.textContent = game.title;
    // Inject iframe code directly
    iframeContainer.innerHTML = game.iframe_code;
    modal.style.display = 'flex';
}

// Request browser full-screen mode for the active game iframe
fullscreenBtn.addEventListener('click', () => {
    const iframe = iframeContainer.querySelector('iframe');
    if (iframe) {
        if (iframe.requestFullscreen) {
            iframe.requestFullscreen();
        } else if (iframe.webkitRequestFullscreen) { /* Safari support */
            iframe.webkitRequestFullscreen();
        } else if (iframe.msRequestFullscreen) { /* IE11 support */
            iframe.msRequestFullscreen();
        }
    }
});

// Close and clear modal (safely destroying the iframe)
function closeGameModal() {
    modal.style.display = 'none';
    iframeContainer.innerHTML = ''; // This unloads the game and cuts off audio instantly
}

closeModal.addEventListener('click', closeGameModal);

// Close modal if user clicks outside the modal layout box
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeGameModal();
    }
});

// Run initialization
loadGames();