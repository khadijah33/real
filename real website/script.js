document.addEventListener("DOMContentLoaded", () => {
  // 1. Navbar Scroll Effect
  const nav = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 80) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
  });

  // 2. Intersection Observer for Reveals
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("active");
      });
    },
    { threshold: 0.1 }
  );

  document
    .querySelectorAll(".reveal-item, .card")
    .forEach((el) => observer.observe(el));
  // 3. Dynamic Property Data (Added IDs and Descriptions)
  const props = [
    {
      id: 1,
      title: "The Obsidian Villa",
      price: "$24.5M",
      loc: "San Francisco",
      img: "https://images.unsplash.com/photo-1613977257363-707ba9348227",
      desc: "An architectural marvel in the heart of San Francisco, featuring cantilevered glass walls and bespoke obsidian finishes.",
    },
    {
      id: 2,
      title: "Azure Waterfront",
      price: "$58.2M",
      loc: "Miami",
      img: "https://images.unsplash.com/photo-1600585152915-d208bec867a1",
      desc: "A coastal masterpiece offering private dockage and 180-degree views of the Atlantic horizon.",
    },
    {
      id: 3,
      title: "Skyline Penthouse",
      price: "$12.0M",
      loc: "NYC",
      img: "https://images.unsplash.com/photo-1600573472550-8090b5e0745e",
      desc: "A triplex penthouse defined by its soaring ceilings and a private terrace overlooking Central Park.",
    },
    {
      id: 4,
      title: "Luxury Apartment",
      price: "$33.5M",
      loc: "Malibu",
      img: "https://images.unsplash.com/photo-1494526585095-c41746248156",
      desc: "The pinnacle of Malibu living, where the sound of the waves meets world-class minimalist design.",
    },
    {
      id: 5,
      title: "Azure Modern House",
      price: "$18.2M",
      loc: "Los Angeles",
      img: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae",
      desc: "A secluded estate in the hills of LA, blending indoor-outdoor living with artisanal craftsmanship.",
    },
    {
      id: 6,
      title: "Colourful Townhouses",
      price: "$120.0M",
      loc: "NYC",
      img: "https://images.unsplash.com/photo-1743819458014-f5cf74f175e3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGx1eHVyeSUyMHNreWxpbmV8ZW58MHx8MHx8fDA%3D",
      desc: "A rare collection of historic New York townhouses restored for the ultimate modern legacy.",
    },
    {
      id: 7,
      title: "Beachside Villa",
      price: "$24.5M",
      loc: "Palm Beach",
      img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
      desc: "A sprawling Palm Beach sanctuary featuring tropical gardens and a private white-sand frontage.",
    },
    {
      id: 8,
      title: "Contemporary Duplex",
      price: "$18.2M",
      loc: "Miami",
      img: "https://images.unsplash.com/photo-1599809275276-6d73b26ccd96?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGNvbnRlbXBvcmFyeSUyMGR1cGxleHxlbnwwfHwwfHx8MA%3D%3D",
      desc: "Two levels of pure architectural refinement located in the most exclusive district of Miami.",
    },
    {
      id: 9,
      title: "Modern Family Home",
      price: "$15.0M",
      loc: "NYC",
      img: "https://images.unsplash.com/photo-1542928658-22251e208ac1?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      desc: "A sophisticated family residence that balances warmth with cutting-edge smart home technology.",
    },
    {
      id: 10,
      title: "Outdoor Dining Area",
      price: "$54.5M",
      loc: "Las Vegas",
      img: "https://images.unsplash.com/photo-1748050870173-a3e47ad89b33?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGx1eHVyeSUyMHBlbnRob3VzZSUyMHBlcmZlY3QlMjBvdXRsb29rfGVufDB8fDB8fHww",
      desc: "An entertainer's dream in the desert, featuring a 5,000 sq ft outdoor lounge and professional kitchen.",
    },
  ];

// 4. RENDERING FOR PORTFOLIO (catalog.html)
const grid = document.getElementById("propertyGrid");
if (grid) {
  grid.innerHTML = props
    .map(
      (p) => `
            <a href="detail.html?id=${p.id}" class="card reveal-item">
                <div class="card-img"><img src="${p.img}" loading="lazy"></div>
                <span class="label-gold">${p.price}</span>
                <h3>${p.title}</h3>
                <p style="opacity: 0.4; font-size: 11px;">${p.loc.toUpperCase()}</p>
            </a>
        `
    )
    .join("");
  document.querySelectorAll(".card").forEach((c) => observer.observe(c));
}

// 5. RENDERING FOR DETAIL PAGE (detail.html)
const urlParams = new URLSearchParams(window.location.search);
const propId = urlParams.get("id");

if (propId) {
  const selectedProp = props.find((p) => p.id == propId);
  if (selectedProp) {
    // Update the Detail Page elements
    const mainImg = document.getElementById("mainImg");
    const title = document.getElementById("propTitle");
    const price = document.getElementById("propPrice");
    const desc = document.getElementById("propDesc");

    if (mainImg) mainImg.src = selectedProp.img;
    if (title) title.innerText = selectedProp.title;
    if (price) price.innerText = selectedProp.price;
    if (desc) desc.innerText = selectedProp.desc;
  }
}

// Observe reveal items
document.querySelectorAll(".reveal-item").forEach((el) => { observer.observe(el); });

});
