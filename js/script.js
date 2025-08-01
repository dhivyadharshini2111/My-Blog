const blogs = [
  {
    title: "Exploring the Forest",
    date: "August 1, 2025",
    author: "Dhivyadharshini G",
    description: "A journey through the lush green forests and the secrets they hold.",
    url: "#"
  },
  {
    title: "Ocean Vibes",
    date: "July 25, 2025",
    author: "Nature Lover",
    description: "Why the ocean inspires calmness and creativity in our lives.",
    url: "#"
  },
  {
    title: "Mountain Escapade",
    date: "July 10, 2025",
    author: "Adventurer X",
    description: "Climbing mountains is more than a sport—it's a spiritual journey.",
    url: "#"
  }
];

function createBlogTiles(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  blogs.forEach(blog => {
    const tile = document.createElement("div");
    tile.className = "blog-tile";
    tile.innerHTML = `
      <h3>${blog.title}</h3>
      <p><strong>Date:</strong> ${blog.date}</p>
      <p><strong>Author:</strong> ${blog.author}</p>
      <p>${blog.description}</p>
      <a href="${blog.url}">Read more</a>
    `;
    container.appendChild(tile);
  });
}

createBlogTiles("blog-container");
createBlogTiles("blog-container-banner");
