// 1. Handle Planet Clicks
const planets = document.querySelectorAll('.planet');

planets.forEach(planet => {
    planet.addEventListener('click', () => {
        const planetName = planet.getAttribute('data-name');
        // Redirects to a page like "earth.html"
        window.location.href = planetName + ".html";
    });
});

