let homeScore = 0;
let guestScore = 0;

const homeEl = document.getElementById("home-score");
const guestEl = document.getElementById("guest-score");
const homeTeam = document.getElementById("home");
const guestTeam = document.getElementById("guest");

function addPoints(team, points) {
  if (team === "home") {
    homeScore += points;
    homeEl.textContent = homeScore;
  } else {
    guestScore += points;
    guestEl.textContent = guestScore;
  }
  highlightLeader();
}

function highlightLeader() {
  homeTeam.classList.remove("leader");
  guestTeam.classList.remove("leader");

  if (homeScore > guestScore) {
    homeTeam.classList.add("leader");
  } else if (guestScore > homeScore) {
    guestTeam.classList.add("leader");
  }
}

function newGame() {
  homeScore = 0;
  guestScore = 0;
  homeEl.textContent = 0;
  guestEl.textContent = 0;
  homeTeam.classList.remove("leader");
  guestTeam.classList.remove("leader");
}
