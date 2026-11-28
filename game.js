// 1. Read the game id from the URL  (game.html?id=minecraft)
const id = new URLSearchParams(window.location.search).get("id");

// 2. Load games.json
fetch("games.json")
  .then(res => res.json())
  .then(games => {
    const game = games[id];

    // 3. If the id is missing or wrong, show a message
    if (!game) {
      document.getElementById("game-page").innerHTML =
        "<h2 style='text-align:center;padding:80px 5%'>Game not found. " +
        "<a href='home.html' style='color:#19c3ff'>Back to all games</a></h2>";
      return;
    }

    // 4. Fill the simple text and links
    document.title = game.title + " - My Tour Games";

    const img = document.getElementById("game-image");
    img.src = game.image;
    img.alt = game.title;

    document.getElementById("game-category").textContent = game.category;
    document.getElementById("game-title").textContent = game.title;
    document.getElementById("game-tagline").textContent = game.tagline;
    document.getElementById("game-description").textContent = game.description;
    document.getElementById("game-platform").textContent = game.platform;
    document.getElementById("game-players").textContent = game.players;
    document.getElementById("game-release").textContent = game.release;
    document.getElementById("game-why").textContent = game.why;
    document.getElementById("game-website").href = game.website;

    // 5. Screenshots (a list in the JSON)
    const shots = document.getElementById("screenshots");
    game.screenshots.forEach(src => {
      const shot = document.createElement("img");
      shot.src = src;
      shot.alt = game.title + " screenshot";
      shots.appendChild(shot);
    });

    // 6. Key features (a list in the JSON)
    const list = document.getElementById("game-features");
    game.features.forEach(text => {
      const li = document.createElement("li");
      li.textContent = "✔ " + text;
      list.appendChild(li);
    });
  })
  .catch(err => console.error("Could not load games.json:", err));
