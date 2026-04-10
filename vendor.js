// Smooth scroll (optional)
document.querySelectorAll('a').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    console.log("Navigation clicked");
  });
});

// Simple animation on scroll
window.addEventListener('scroll', () => {
  document.querySelectorAll('.card').forEach(card => {
    let position = card.getBoundingClientRect().top;
    let screenHeight = window.innerHeight;

    if (position < screenHeight - 100) {
      card.style.opacity = 1;
      card.style.transform = "translateY(0)";
    }
  });
});