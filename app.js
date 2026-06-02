// ================= APPLICATION CORE DATA MODELS =================
const movieCatalogue = [
    { id: 1, title: "Venom", runtime: "120 min", genre: "ACTION", type: "IMAX 3D", price: "$14.50", img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=400&q=80", times: ["13:00", "16:30", "20:00", "22:45"] },
    { id: 2, title: "Dunkirk", runtime: "118 min", genre: "ACTION, DRAMA", type: "2D", price: "$12.00", img: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=400&q=80", times: ["11:00", "14:15", "18:00", "21:30"] },
    { id: 3, title: "Batman vs Superman", runtime: "125 min", genre: "ACTION", type: "3D", price: "$13.50", img: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?auto=format&fit=crop&w=400&q=80", times: ["12:00", "15:45", "19:15"] },
    { id: 4, title: "John Wick 2", runtime: "116 min", genre: "ACTION, THRILLER", type: "2D", price: "$12.00", img: "https://images.unsplash.com/photo-1618336753974-aae8e04506aa?auto=format&fit=crop&w=400&q=80", times: ["14:00", "17:15", "20:45", "23:15"] },
    { id: 5, title: "Aquaman", runtime: "120 min", genre: "ADVENTURE", type: "IMAX 3D", price: "$14.50", img: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=400&q=80", times: ["10:30", "13:45", "17:00", "21:00"] }
];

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

// Populate homepage elements grids
function renderHomeDashboard() {
    const moviesContainer = document.getElementById('movies-container');
    const comingSoonContainer = document.getElementById('coming-soon-container');
    
    if(!moviesContainer || !comingSoonContainer) return;
    
    moviesContainer.innerHTML = '';
    comingSoonContainer.innerHTML = '';

    movieCatalogue.forEach(movie => {
        moviesContainer.innerHTML += `
            <div class="group cursor-pointer">
                <div class="aspect-[2/3] w-full bg-gray-900 overflow-hidden mb-3 relative rounded-xs">
                    <img src="${movie.img}" alt="${movie.title}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500 filter brightness-90">
                </div>
                <h3 class="text-xs font-bold text-gray-200 group-hover:text-brandRed transition truncate uppercase tracking-wide">${movie.title}</h3>
                <p class="text-[10px] text-gray-500 mt-0.5 tracking-wider">${movie.runtime} <span class="mx-1">|</span> ${movie.genre}</p>
            </div>
        `;
        
        comingSoonContainer.innerHTML += `
            <div class="group cursor-pointer">
                <div class="aspect-[2/3] w-full bg-gray-900 overflow-hidden mb-3 relative rounded-xs">
                    <img src="${movie.img}" alt="${movie.title}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500 filter brightness-75">
                    <div class="absolute bottom-0 left-0 right-0 bg-brandRed text-white text-[10px] font-bold py-2 px-3 flex items-center space-x-2">
                        <i class="far fa-calendar-alt"></i>
                        <span class="tracking-wider uppercase">COMING SOON</span>
                    </div>
                </div>
                <h3 class="text-xs font-bold text-gray-200 group-hover:text-brandRed transition truncate uppercase tracking-wide">${movie.title}</h3>
                <p class="text-[10px] text-gray-500 mt-0.5 tracking-wider">${movie.type}</p>
            </div>
        `;
    });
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
                <div class="flex flex-wrap gap-2 w-full md:w-auto">${showtimeButtons}</div>
            </div>
        `;
    });
}

// Render Content for All Movies Index View Grid
function renderAllMoviesView() {
    const target = document.getElementById('all-movies-target');
    target.innerHTML = '';

    movieCatalogue.forEach(movie => {
        target.innerHTML += `
            <div class="group bg-cardBg border border-gray-900 p-3 rounded-xs flex flex-col justify-between">
                <div>
                    <div class="aspect-[2/3] overflow-hidden mb-3">
                        <img src="${movie.img}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500">
                    </div>
                    <h3 class="text-sm font-bold uppercase tracking-wide line-clamp-1">${movie.title}</h3>
                    <p class="text-[10px] text-gray-400 mt-0.5">${movie.genre}</p>
                </div>
                <div class="flex justify-between items-center mt-4 pt-2 border-t border-gray-900">
                    <span class="text-xs font-mono text-brandRed font-semibold">${movie.price}</span>
                    <span class="text-[9px] text-gray-500 border border-gray-800 px-1.5 uppercase">${movie.type}</span>
                </div>
            </div>
        `;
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
    // Bind click handlers to all navigation components elements tracking 'data-nav'
    document.body.addEventListener('click', (event) => {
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
});