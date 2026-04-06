const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

// Enable CORS so your frontend can talk to this backend
app.use(cors());
app.use(express.json());

// This is your "Database" on the server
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



// Route to get all properties
app.get('/api/properties', (req, res) => {
    res.json(properties);
});

// Route to get a single property by ID
app.get('/api/properties/:id', (req, res) => {
    const prop = properties.find(p => p.id == req.params.id);
    if (prop) res.json(prop);
    else res.status(404).send('Property not found');
});

app.listen(PORT, () => {
    console.log(`LUXE Backend running at http://localhost:${PORT}`);
});
