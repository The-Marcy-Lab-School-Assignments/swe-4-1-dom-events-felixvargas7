const playlists = [
  {
    title: "Chill Vibes",
    image: "./img/playlist-chill.jpg",
    description: "A playlist for chill vibes",
  },
  {
    title: "Focus",
    image: "./img/playlist-focus.jpg",
    description: "A playlist for focus",
  },
  {
    title: "Late Night",
    image: "./img/playlist-late-night.jpg",
    description: "A playlist for late night",
  },
  {
    title: "Love Songs",
    image: "./img/playlist-love.jpg",
    description: "A playlist for love songs",
  },
  {
    title: "Oldies",
    image: "./img/playlist-oldies.jpg",
    description: "A playlist for oldies",
  },
  {
    title: "Sad",
    image: "./img/playlist-sad.jpg",
    description: "A playlist for sad songs",
  },
];

const playlistsList = document.querySelector("#playlists-grid");

playlists.forEach((playlist) => {
  const playlistLi = document.createElement("li");
  playlistLi.classList.add("playlist-card");
  const img = document.createElement("img");
  const title = document.createElement("h3");
  const description = document.createElement("p");

  img.src = playlist.image;
  img.alt = "Playlist Cover";
  title.textContent = `${playlist.title}`;
  description.textContent = `${playlist.description}`;

  playlistLi.append(img, title, description);
  playlistsList.append(playlistLi);

  playlistLi.addEventListener("click", () => {
    playlistLi.classList.toggle("selected");
    document.querySelector("#now-playing-title").textContent = playlist.title;
  });
});
