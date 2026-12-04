// Site content that changes: contact details and the catalogue of works.
// To add a painting: put the photo in assets/works/ and fill in an entry below.
// Entries without an "image" show as a coloured "Image to come" tile.
window.SITE = {
  email: "",      // e.g. "studio@silvanastefanovski.com" — leave "" to hide
  instagram: "",  // e.g. "silvanastefanovski" (handle only) — leave "" to hide

  works: [
    // {
    //   title: "Title of the painting",
    //   year: "2025",
    //   medium: "Oil on linen",
    //   size: "90 × 120 cm",
    //   series: "Place",              // Motherhood | Identity | Place
    //   image: "assets/works/file-name.jpg",
    //   sold: false
    // },
    { image: "assets/works/yellow-florals.webp", alt: "Purple, pink and teal brushstrokes across a yellow field", sold: true },
    { image: "assets/works/flowers-in-vase.webp", alt: "Orange and yellow flowers in a patterned vase against a green background", sold: true },
    { image: "assets/works/purple-florals.webp", alt: "Dense pink and purple flower forms with green and ochre accents" },
    { image: "assets/works/pink-and-blue-florals.webp", alt: "Pink, blue and copper flower forms over a dark background" },
    { image: "assets/works/red-florals.webp", alt: "Textured red and pink flower forms with blue accents in a wooden frame", sold: true },
    { image: "assets/works/beach-scene.webp", alt: "Beachgoers and colourful umbrellas along a sandy shore beside a calm blue sea", sold: true }
  ]
};
