// Mock data for CAF page
const matchesData = [
  {
    id: 1,
    competition: "AFCON 2023 Qualifiers",
    date: "2023-11-15",
    time: "18:00",
    team1: { name: "Egypt", logo: "https://flagsapi.com/EG/flat/64.png" },
    team2: { name: "Senegal", logo: "https://flagsapi.com/SN/flat/64.png" },
    venue: "Cairo International Stadium",
  },
  {
    id: 2,
    competition: "AFCON 2023 Qualifiers",
    date: "2023-11-16",
    time: "20:00",
    team1: { name: "Morocco", logo: "https://flagsapi.com/MA/flat/64.png" },
    team2: { name: "Nigeria", logo: "https://flagsapi.com/NG/flat/64.png" },
    venue: "Stade Mohammed V",
  },
  {
    id: 3,
    competition: "CAF Champions League",
    date: "2023-11-18",
    time: "16:00",
    team1: {
      name: "Al Ahly",
      logo: "https://upload.wikimedia.org/wikipedia/en/thumb/7/7c/Al_Ahly_SC_logo.svg/1200px-Al_Ahly_SC_logo.svg.png",
    },
    team2: {
      name: "Wydad AC",
      logo: "https://upload.wikimedia.org/wikipedia/en/thumb/6/6d/Wydad_Athletic_Club_logo.svg/1200px-Wydad_Athletic_Club_logo.svg.png",
    },
    venue: "Al Salam Stadium",
  },
];

const teamsData = [
  {
    id: 1,
    name: "Egypt",
    logo: "https://flagsapi.com/EG/flat/64.png",
    ranking: 1,
    coach: "Carlos Queiroz",
    nextMatch: "vs Senegal, Nov 15",
  },
  {
    id: 2,
    name: "Senegal",
    logo: "https://flagsapi.com/SN/flat/64.png",
    ranking: 2,
    coach: "Aliou Cissé",
    nextMatch: "vs Egypt, Nov 15",
  },
  {
    id: 3,
    name: "Morocco",
    logo: "https://flagsapi.com/MA/flat/64.png",
    ranking: 3,
    coach: "Walid Regragui",
    nextMatch: "vs Nigeria, Nov 16",
  },
  {
    id: 4,
    name: "Nigeria",
    logo: "https://flagsapi.com/NG/flat/64.png",
    ranking: 4,
    coach: "José Peseiro",
    nextMatch: "vs Morocco, Nov 16",
  },
];

function displayMatches() {
  const matchesContainer = document.getElementById("matches-container");
  if (!matchesContainer) return;

  matchesData.forEach((match) => {
    const matchCard = document.createElement("div");
    matchCard.className = "match-card";

    matchCard.innerHTML = `
            <div class="match-header">
                <h3>${match.competition}</h3>
                <div class="match-info">${match.date} | ${match.time}</div>
            </div>
            <div class="match-content">
                <div class="teams">
                    <div class="team">
                        <div class="team-logo">
                            <img src="${match.team1.logo}" alt="${match.team1.name}">
                        </div>
                        <div class="team-name">${match.team1.name}</div>
                    </div>
                    <div class="vs">VS</div>
                    <div class="team">
                        <div class="team-logo">
                            <img src="${match.team2.logo}" alt="${match.team2.name}">
                        </div>
                        <div class="team-name">${match.team2.name}</div>
                    </div>
                </div>
                <div class="match-info">${match.venue}</div>
                <button class="btn" style="padding: 8px 20px; font-size: 0.9rem;">Get Tickets</button>
            </div>
        `;

    matchesContainer.appendChild(matchCard);
  });
}

function displayTeams() {
  const teamsContainer = document.getElementById("teams-container");
  if (!teamsContainer) return;

  teamsData.forEach((team) => {
    const teamCard = document.createElement("div");
    teamCard.className = "team-card";

    teamCard.innerHTML = `
            <div class="team-header">
                <div class="team-logo" style="width: 80px; height: 80px; margin: 0 auto;">
                    <img src="${team.logo}" alt="${team.name}">
                </div>
                <h3>${team.name}</h3>
            </div>
            <div class="news-content">
                <div style="margin-bottom: 15px;">
                    <strong>FIFA Ranking:</strong> ${team.ranking}
                </div>
                <div style="margin-bottom: 15px;">
                    <strong>Coach:</strong> ${team.coach}
                </div>
                <div style="margin-bottom: 15px;">
                    <strong>Next Match:</strong> ${team.nextMatch}
                </div>
                <button class="btn" style="padding: 8px 20px; font-size: 0.9rem; width: 100%;" onclick="viewTeamProducts('${team.name.toLowerCase()}')">Shop ${
      team.name
    }</button>
            </div>
        `;

    teamsContainer.appendChild(teamCard);
  });
}

function displayTeamProducts(filter = "all") {
  const teamProductsContainer = document.getElementById("team-products");
  if (!teamProductsContainer) return;

  teamProductsContainer.innerHTML = "";

  const filteredProducts =
    filter === "all"
      ? productsData
      : productsData.filter((product) => product.team === filter);

  filteredProducts.forEach((product) => {
    const productCard = document.createElement("div");
    productCard.className = "product-card";

    let badgeHtml = "";
    if (product.badge) {
      badgeHtml = `<div class="product-badge">${product.badge}</div>`;
    }

    let originalPriceHtml = "";
    if (product.originalPrice) {
      originalPriceHtml = `<span class="original-price">$${product.originalPrice.toFixed(
        2
      )}</span>`;
    }

    let ratingHtml = "";
    for (let i = 1; i <= 5; i++) {
      if (i <= Math.floor(product.rating)) {
        ratingHtml += '<i class="fas fa-star"></i>';
      } else if (
        i === Math.ceil(product.rating) &&
        !Number.isInteger(product.rating)
      ) {
        ratingHtml += '<i class="fas fa-star-half-alt"></i>';
      } else {
        ratingHtml += '<i class="far fa-star"></i>';
      }
    }

    productCard.innerHTML = `
            ${badgeHtml}
            <div class="product-image">
                <img src="${product.image}" alt="${product.title}">
                <div class="product-actions">
                    <button onclick="viewProduct(${
                      product.id
                    })"><i class="fas fa-eye"></i></button>
                    <button><i class="far fa-heart"></i></button>
                    <button><i class="fas fa-sync-alt"></i></button>
                </div>
            </div>
            <div class="product-info">
                <div class="product-category">${
                  product.category.charAt(0).toUpperCase() +
                  product.category.slice(1)
                }</div>
                <div class="product-title">${product.title}</div>
                <div class="product-price">
                    <span class="current-price">$${product.price.toFixed(
                      2
                    )}</span>
                    ${originalPriceHtml}
                </div>
                <div class="product-rating">${ratingHtml} (${
      product.rating
    })</div>
                <button class="add-to-cart" onclick="addToCart(${
                  product.id
                })">Add to Cart</button>
            </div>
        `;

    teamProductsContainer.appendChild(productCard);
  });
}

function viewTeamProducts(team) {
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach((btn) => {
    if (btn.getAttribute("data-filter") === team) {
      btn.click();
    }
  });
}

function initCAFPage() {
  const filterBtns = document.querySelectorAll(".filter-btn");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");
      displayTeamProducts(filter);
    });
  });
}

// Initialize CAF page
document.addEventListener("DOMContentLoaded", () => {
  displayMatches();
  displayTeams();
  displayTeamProducts();
  initCAFPage();
});
