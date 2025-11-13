// Mock data for tourist page
const placesData = [
  {
    id: 1,
    name: "Nile Ritz-Carlton",
    type: "hotel",
    location: "Cairo, Egypt",
    price: "$250/night",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    features: ["Pool", "Spa", "Restaurant", "WiFi"],
  },
  {
    id: 2,
    name: "Sofitel Casablanca",
    type: "hotel",
    location: "Casablanca, Morocco",
    price: "$180/night",
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    features: ["Beach", "Pool", "Bar", "WiFi"],
  },
  {
    id: 3,
    name: "Abou El Sid",
    type: "restaurant",
    location: "Cairo, Egypt",
    price: "$$",
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    features: ["Traditional", "Vegetarian", "Alcohol"],
  },
  {
    id: 4,
    name: "La Sqala",
    type: "restaurant",
    location: "Casablanca, Morocco",
    price: "$$",
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1559329007-40df8a9345d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    features: ["Seafood", "Traditional", "Garden"],
  },
  {
    id: 5,
    name: "Pyramids of Giza",
    type: "attraction",
    location: "Giza, Egypt",
    price: "$15",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    features: ["Historical", "Guided Tours", "Photography"],
  },
  {
    id: 6,
    name: "Hassan II Mosque",
    type: "attraction",
    location: "Casablanca, Morocco",
    price: "$12",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1570007382337-1c1464c2bb16?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    features: ["Religious", "Architecture", "Guided Tours"],
  },
];

const venuesData = [
  {
    id: 1,
    name: "Cairo International Stadium",
    city: "Cairo",
    country: "Egypt",
    capacity: "75,000",
    tournaments: ["AFCON", "World Cup Qualifiers"],
  },
  {
    id: 2,
    name: "Stade Mohammed V",
    city: "Casablanca",
    country: "Morocco",
    capacity: "67,000",
    tournaments: ["AFCON", "CAF Champions League"],
  },
  {
    id: 3,
    name: "Stade du 26 Mars",
    city: "Bamako",
    country: "Mali",
    capacity: "50,000",
    tournaments: ["AFCON Qualifiers", "International Friendlies"],
  },
  {
    id: 4,
    name: "FNB Stadium",
    city: "Johannesburg",
    country: "South Africa",
    capacity: "94,736",
    tournaments: ["AFCON", "World Cup"],
  },
];

const travelTipsData = [
  {
    id: 1,
    title: "Visa Requirements for African Countries",
    date: "Updated: October 2023",
    excerpt:
      "Complete guide to visa requirements for popular CAF tournament destinations across Africa.",
    image:
      "https://images.unsplash.com/photo-1580086320407-b80d8d8c3e8e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 2,
    title: "Best Time to Visit Tournament Host Cities",
    date: "Updated: September 2023",
    excerpt:
      "Weather patterns and ideal travel seasons for major CAF tournament locations.",
    image:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 3,
    title: "Local Transportation Guide",
    date: "Updated: August 2023",
    excerpt:
      "Navigating public transport in major African cities during tournament season.",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
  },
];

function displayPlaces(filter = "all") {
  const placesContainer = document.getElementById("places-container");
  if (!placesContainer) return;

  placesContainer.innerHTML = "";

  const filteredPlaces =
    filter === "all"
      ? placesData
      : placesData.filter((place) => place.type === filter);

  filteredPlaces.forEach((place) => {
    const placeCard = document.createElement("div");
    placeCard.className = "place-card";

    let ratingHtml = "";
    for (let i = 1; i <= 5; i++) {
      if (i <= Math.floor(place.rating)) {
        ratingHtml += '<i class="fas fa-star"></i>';
      } else if (
        i === Math.ceil(place.rating) &&
        !Number.isInteger(place.rating)
      ) {
        ratingHtml += '<i class="fas fa-star-half-alt"></i>';
      } else {
        ratingHtml += '<i class="far fa-star"></i>';
      }
    }

    const featuresHtml = place.features
      .map((feature) => `<span class="feature">${feature}</span>`)
      .join("");

    placeCard.innerHTML = `
            <div class="place-image">
                <img src="${place.image}" alt="${place.name}">
            </div>
            <div class="place-content">
                <div class="place-rating">
                    ${ratingHtml} ${place.rating}
                </div>
                <div class="place-title">${place.name}</div>
                <div class="place-location">
                    <i class="fas fa-map-marker-alt"></i> ${place.location}
                </div>
                <div class="place-price">${place.price}</div>
                <div class="place-features">
                    ${featuresHtml}
                </div>
                <button class="btn" style="padding: 8px 20px; font-size: 0.9rem; width: 100%;">View Details</button>
            </div>
        `;

    placesContainer.appendChild(placeCard);
  });
}

function displayVenues() {
  const venueList = document.getElementById("venue-list");
  if (!venueList) return;

  venuesData.forEach((venue) => {
    const venueItem = document.createElement("div");
    venueItem.className = "venue-item";
    venueItem.style.cssText = `
            background: white;
            padding: 20px;
            margin-bottom: 15px;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        `;

    const tournamentsHtml = venue.tournaments
      .map(
        (tournament) =>
          `<span style="background: var(--light); padding: 4px 8px; border-radius: 12px; font-size: 0.8rem; margin-right: 5px;">${tournament}</span>`
      )
      .join("");

    venueItem.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 10px;">
                <h3 style="margin: 0; color: var(--primary);">${venue.name}</h3>
                <span style="background: var(--secondary); color: var(--dark); padding: 4px 8px; border-radius: 12px; font-size: 0.8rem; font-weight: bold;">Capacity: ${venue.capacity}</span>
            </div>
            <div style="color: var(--gray); margin-bottom: 10px;">
                <i class="fas fa-map-marker-alt"></i> ${venue.city}, ${venue.country}
            </div>
            <div style="margin-bottom: 10px;">
                <strong>Hosted Tournaments:</strong>
                <div style="margin-top: 5px;">${tournamentsHtml}</div>
            </div>
            <button class="btn" style="padding: 8px 20px; font-size: 0.9rem;">Find Nearby Hotels</button>
        `;

    venueList.appendChild(venueItem);
  });
}

function displayTravelTips() {
  const travelTipsContainer = document.getElementById("travel-tips");
  if (!travelTipsContainer) return;

  travelTipsData.forEach((tip) => {
    const tipCard = document.createElement("div");
    tipCard.className = "news-card";

    tipCard.innerHTML = `
            <div class="news-image">
                <img src="${tip.image}" alt="${tip.title}">
            </div>
            <div class="news-content">
                <div class="news-date">${tip.date}</div>
                <h3>${tip.title}</h3>
                <p>${tip.excerpt}</p>
                <a href="#" class="read-more">Read Guide →</a>
            </div>
        `;

    travelTipsContainer.appendChild(tipCard);
  });
}

function initTouristPage() {
  const filterBtns = document.querySelectorAll(".filter-btn");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-type");
      displayPlaces(filter);
    });
  });
}

// Initialize tourist page
document.addEventListener("DOMContentLoaded", () => {
  displayPlaces();
  displayVenues();
  displayTravelTips();
  initTouristPage();
});
