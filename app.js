// ================= APPLICATION CORE DATA MODELS =================
const movieCatalogue = [
    { id: 1, title: "Venom", runtime: "120 min", genre: "ACTION", type: "IMAX 3D", price: "$14.50", img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=400&q=80", times: ["13:00", "16:30", "20:00", "22:45"], description: "A hard-hitting action thriller with a darker edge and blockbuster spectacle.", video: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" },
    { id: 2, title: "Dunkirk", runtime: "118 min", genre: "ACTION, DRAMA", type: "2D", price: "$12.00", img: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=400&q=80", times: ["11:00", "14:15", "18:00", "21:30"], description: "A gripping wartime story told through immersive visuals and high-intensity pacing.", video: "https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4" },
    { id: 3, title: "Batman vs Superman", runtime: "125 min", genre: "ACTION", type: "3D", price: "$13.50", img: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?auto=format&fit=crop&w=400&q=80", times: ["12:00", "15:45", "19:15"], description: "An epic clash of iconic superheroes with cinematic visual effects and high stakes.", video: "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" },
    { id: 4, title: "John Wick 2", runtime: "116 min", genre: "ACTION, THRILLER", type: "2D", price: "$12.00", img: "https://images.unsplash.com/photo-1618336753974-aae8e04506aa?auto=format&fit=crop&w=400&q=80", times: ["14:00", "17:15", "20:45", "23:15"], description: "A relentless action sequel with stylish choreography and a dramatic world of assassins.", video: "https://storage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4" },
    { id: 5, title: "Aquaman", runtime: "120 min", genre: "ADVENTURE", type: "IMAX 3D", price: "$14.50", img: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=400&q=80", times: ["10:30", "13:45", "17:00", "21:00"], description: "A visually spectacular aquatic adventure built for big screens and immersive effects.", video: "https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4" }
];

const TMDB_API_KEY = 'YOUR_API_KEY';
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_POPULAR_URL = `${TMDB_BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}&language=en-US&page=1`;
const TMDB_DEFAULT_VIDEO = 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';

function getMovieVideoUrl(movie) {
    return movie.video || TMDB_DEFAULT_VIDEO;
}

function getMovieDetailsText(movie) {
    return movie.description || movie.overview || 'Stream this title instantly with CinePulse.';
}

function createMovieCard(movie, showPrice = true) {
    return `
        <div data-action="play-movie" data-movie-id="${movie.id}" class="group relative cursor-pointer overflow-hidden rounded-xs bg-cardBg border border-gray-900">
            <div class="aspect-[2/3] overflow-hidden relative">
                <img src="${movie.img}" alt="${movie.title}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500">
                <button type="button" data-action="play-movie" data-movie-id="${movie.id}" class="absolute inset-x-4 bottom-4 bg-black/75 text-white text-[10px] uppercase font-semibold tracking-wide py-2 rounded-sm opacity-100 transition">
                    <i class="fas fa-play mr-2"></i>Play
                </button>
            </div>
            <div class="p-3">
                <h3 class="text-sm font-bold uppercase tracking-wide line-clamp-1">${movie.title}</h3>
                <p class="text-[10px] text-gray-400 mt-1">${movie.genre}</p>
                ${showPrice ? `<div class="mt-3 flex justify-between items-center"><span class="text-xs font-mono text-brandRed font-semibold">${movie.price}</span><span class="text-[9px] text-gray-500 border border-gray-800 px-1.5 uppercase">${movie.type}</span></div>` : ''}
            </div>
        </div>
    `;
}

async function loadPopularMoviesFromTMDB() {
    if (!TMDB_API_KEY || TMDB_API_KEY === 'YOUR_API_KEY') {
        console.warn('TMDB API key is not configured. Using local fallback movie catalogue.');
        return;
    }

    try {
        const response = await fetch(TMDB_POPULAR_URL);
        if (!response.ok) {
            throw new Error(`TMDB API request failed with status ${response.status}`);
        }

        const data = await response.json();
        if (!Array.isArray(data.results) || data.results.length === 0) {
            return;
        }

        const fetchedMovies = data.results.map(movie => ({
            id: movie.id,
            title: movie.title || movie.original_title || 'Untitled',
            runtime: movie.release_date ? `${movie.release_date.slice(0, 4)} release` : 'Unknown',
            genre: 'Popular',
            type: '2D',
            price: '$12.00',
            img: movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : 'https://via.placeholder.com/400x600?text=No+Image',
            times: ["12:00", "15:00", "18:00", "21:00"],
            description: movie.overview || 'Enjoy this movie with CinePulse streaming.',
            video: TMDB_DEFAULT_VIDEO
        }));

        movieCatalogue.splice(0, movieCatalogue.length, ...fetchedMovies);

        if (document.getElementById('view-home')?.classList.contains('block')) {
            renderHomeDashboard();
        }
    } catch (error) {
        console.error('Failed to fetch popular movies from TMDB:', error);
    }
}

function openMoviePlayer(movieId) {
    const movie = movieCatalogue.find(item => item.id === Number(movieId));
    if (!movie) return;

    const playerModal = document.getElementById('movie-player-modal');
    const playerVideo = document.getElementById('movie-player-video');
    const playerTitle = document.getElementById('movie-player-title');
    const playerMeta = document.getElementById('movie-player-meta');
    const playerDescription = document.getElementById('movie-player-description');

    if (!playerModal || !playerVideo || !playerTitle || !playerMeta || !playerDescription) return;

    playerTitle.textContent = movie.title;
    playerMeta.textContent = `${movie.genre} • ${movie.runtime}`;
    playerDescription.textContent = getMovieDetailsText(movie);
    playerVideo.src = getMovieVideoUrl(movie);
    playerVideo.controls = true;
    playerVideo.setAttribute('playsinline', 'true');
    playerVideo.load();
    playerVideo.play().catch(() => {});

    playerModal.classList.remove('hidden');
    playerModal.classList.add('flex');
}

function closeMoviePlayer() {
    const playerModal = document.getElementById('movie-player-modal');
    const playerVideo = document.getElementById('movie-player-video');

    if (playerVideo) {
        playerVideo.pause();
        playerVideo.currentTime = 0;
        playerVideo.removeAttribute('src');
    }

    if (playerModal) {
        playerModal.classList.remove('flex');
        playerModal.classList.add('hidden');
    }
}

const newsArticles = [
    { title: "The Evolution of 3D Cinema Production Technology", date: "June 02, 2026", excerpt: "An in-depth look into modern laser projection mechanics transforming contemporary theater spaces worldwide.", img: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=80" },
    { title: "Behind the Scenes of the Imagix Sound Upgrade", date: "May 28, 2026", excerpt: "How Dolby Atmos spatial audio deployment creates an ultra-realistic field of immersion for standard theater auditoriums.", img: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=600&q=80" }
];

// ================= ROUTING CONTROLLER ENGINE =================
function handleNavigationRouter(targetViewId) {
    // 1. Gather all content views elements blocks
    const views = document.querySelectorAll('.view-content');
    
    // 2. Hide all view panels and toggle structural visibility states cleanly
    views.forEach(view => {
        view.classList.remove('block');
        view.classList.add('hidden');
    });

    // 3. Unhide target context container element
    const activeView = document.getElementById(`view-${targetViewId}`);
    if (activeView) {
        activeView.classList.remove('hidden');
        activeView.classList.add('block');
    }

    // 4. Update Header Nav Link Styling states
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        if (link.getAttribute('data-nav') === targetViewId) {
            link.classList.add('text-brandRed', 'font-semibold', 'border-brandRed');
            link.classList.remove('text-gray-400', 'border-transparent');
        } else {
            link.classList.remove('text-brandRed', 'font-semibold', 'border-brandRed');
            link.classList.add('text-gray-400', 'border-transparent');
        }
    });

    // Window scroll reset to top optimization for consistent user experience
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Execute specific view hydrations if routing outside default main homepage view
    if (targetViewId === 'schedule') renderScheduleView();
    if (targetViewId === 'movies') renderAllMoviesView();
    if (targetViewId === 'news') renderNewsView();
}

// ================= RENDERING TEMPLATE INJECTORS =================

function renderHeroSection(movie) {
    const heroSection = document.getElementById('hero-hero-section');
    const heroTitle = document.getElementById('hero-title');
    const heroMeta = document.getElementById('hero-meta');
    const heroDescription = document.getElementById('hero-description');
    const heroWatchButton = document.getElementById('hero-watch-button');

    if (!heroSection || !heroTitle || !heroMeta || !heroDescription || !heroWatchButton) return;

    heroSection.style.backgroundImage = `linear-gradient(to bottom, rgba(5,7,10,0.2), rgba(5,7,10,1)), url('${movie.img}')`;
    heroTitle.textContent = movie.title;
    heroMeta.textContent = `${movie.genre} • ${movie.runtime}`;
    heroDescription.textContent = getMovieDetailsText(movie);
    heroWatchButton.dataset.movieId = movie.id;
}

function renderMovieRow(containerId, movies) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = movies.map(movie => createMovieCard(movie, false)).join('');
}

function renderHomeDashboard() {
    const heroMovie = movieCatalogue[0] || movieCatalogue[1] || { id: 1, title: 'CinePulse', runtime: '0 min', genre: 'DRAMA', img: 'https://via.placeholder.com/1200x700?text=CinePulse', description: 'Stream the best titles instantly.', video: TMDB_DEFAULT_VIDEO };

    renderHeroSection(heroMovie);
    renderMovieRow('continue-container', movieCatalogue.slice(0, 5));
    renderMovieRow('popular-container', movieCatalogue.slice(0, 6));
    renderMovieRow('coming-soon-container', movieCatalogue.slice(0, 5));
}

// Render Content for Schedule View Layout Component
function renderScheduleView() {
    const target = document.getElementById('schedule-target');
    target.innerHTML = '';

    movieCatalogue.forEach(movie => {
        let showtimeButtons = movie.times.map(t => `<button class="bg-tabGray border border-gray-800 hover:border-brandRed hover:text-white px-4 py-2 text-xs font-mono text-gray-300 transition rounded-xs">${t}</button>`).join('');
        
        target.innerHTML += `
            <div class="flex flex-col md:flex-row items-start md:items-center bg-cardBg p-5 border border-gray-900 gap-6 rounded-xs">
                <img src="${movie.img}" class="w-20 h-28 object-cover bg-gray-800 rounded-sm">
                <div class="flex-grow">
                    <span class="text-[9px] bg-brandRed/20 text-brandRed font-bold tracking-widest px-2 py-0.5 uppercase rounded-sm">${movie.type}</span>
                    <h3 class="text-lg font-bold uppercase tracking-wide mt-1.5">${movie.title}</h3>
                    <p class="text-xs text-gray-500">${movie.genre} &bull; ${movie.runtime}</p>
                </div>
                <div class="flex flex-col items-end gap-3 w-full md:w-auto">
                    <div class="flex flex-wrap gap-2 w-full md:w-auto">${showtimeButtons}</div>
                    <button data-action="play-movie" data-movie-id="${movie.id}" class="bg-brandRed text-white uppercase text-[10px] font-semibold px-4 py-2 rounded-xs hover:bg-red-700 transition">Watch Now</button>
                </div>
            </div>
        `;
    });
}

// Render Content for All Movies Index View Grid
function renderAllMoviesView() {
    const target = document.getElementById('all-movies-target');
    target.innerHTML = '';

    movieCatalogue.forEach(movie => {
        target.innerHTML += createMovieCard(movie, true);
    });
}

// Render Content for News Articles Stream List
function renderNewsView() {
    const target = document.getElementById('news-target');
    target.innerHTML = '';

    newsArticles.forEach(article => {
        target.innerHTML += `
            <article class="bg-cardBg border border-gray-900 overflow-hidden flex flex-col rounded-xs group">
                <div class="aspect-[16/9] overflow-hidden bg-gray-900">
                    <img src="${article.img}" class="w-full h-full object-cover group-hover:scale-102 transition duration-500">
                </div>
                <div class="p-6 space-y-3">
                    <span class="text-[10px] font-mono text-gray-500 block uppercase">${article.date}</span>
                    <h3 class="text-xl font-bold text-gray-100 hover:text-brandRed transition cursor-pointer">${article.title}</h3>
                    <p class="text-xs leading-relaxed text-gray-400">${article.excerpt}</p>
                    <a href="#" class="inline-block text-xs font-bold tracking-wider text-brandRed uppercase pt-2 hover:underline">Read Article &rarr;</a>
                </div>
            </article>
        `;
    });
}

// ================= GLOBAL BINDINGS INITIALIZATION =================
document.addEventListener('DOMContentLoaded', () => {
    // Bind click handlers to all navigation components elements tracking 'data-nav' and in-page action buttons
    document.body.addEventListener('click', (event) => {
        const actionBtn = event.target.closest('[data-action]');
        if (actionBtn) {
            const action = actionBtn.getAttribute('data-action');
            const movieId = actionBtn.getAttribute('data-movie-id');

            if (action === 'play-movie') {
                openMoviePlayer(movieId);
                return;
            }

            if (action === 'close-player') {
                closeMoviePlayer();
                return;
            }
        }

        const targetBtn = event.target.closest('[data-nav]');
        if (targetBtn) {
            const destinationView = targetBtn.getAttribute('data-nav');
            handleNavigationRouter(destinationView);
        }
        
        // Handle logo click navigation back to home view panel
        const brandLogo = event.target.closest('[data-page="home"]');
        if (brandLogo) {
            handleNavigationRouter('home');
        }
    });

    // Populate default core content dashboard on initial lifecycle run load
    renderHomeDashboard();
    loadPopularMoviesFromTMDB();

    const playerContent = document.querySelector('#movie-player-modal > div');
    if (playerContent) {
        playerContent.addEventListener('click', event => event.stopPropagation());
    }
});