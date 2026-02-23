const images = [
  {
    title: "Goldener Blick auf die Hagia Sophia",
    src: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200"
  },
  {
    title: "Magie der Blauen Moschee",
    src: "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b"
  },
  {
    title: "Zwischen zwei Kontinenten – Am Bosporus",
    src: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad"
  },
  {
    title: "Galata über den Dächern Istanbuls",
    src: "https://images.unsplash.com/photo-1584972191378-d70853fc47fc"
  },
  {
    title: "Abendrot über Istanbul",
    src: "https://images.unsplash.com/photo-1596484552834-6a58f850e0a1"
  },
  {
    title: "Lichter der Skyline",
    src: "https://images.unsplash.com/photo-1533106418989-88406c7cc8ca"
  },
  {
    title: "Leben in den Straßen Istanbuls",
    src: "https://images.unsplash.com/photo-1605695663895-32422e096ba7"
  }
];

let currentIndex = 0;

function init() {
  renderGallery();
}

function getGalleryCardHTML(i) {
  return `
    <div class="card" 
         onclick="openModal(${i})"
         onkeydown="if(event.key === 'Enter') openModal(${i})">
      <img src="${images[i].src}?w=800&auto=format&fit=crop" 
           alt="${images[i].title}" 
           tabindex="0">
      <div class="caption">${images[i].title}</div>
    </div>
  `;
}

function renderGallery() {
  const gallery = document.getElementById("gallery");
  gallery.innerHTML = "";

  for (let i = 0; i < images.length; i++) {
    gallery.innerHTML += getGalleryCardHTML(i);
  }
}

function openModal(index) {
  currentIndex = index;

  const modal = document.getElementById("modal");
  modal.style.display = "flex";
  document.body.style.overflow = "hidden";

  updateModalImage();
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
  document.body.style.overflow = "";
}

function updateModalImage() {
  const img = document.getElementById("modalImg");
  const title = document.getElementById("modalTitle");

  img.src = images[currentIndex].src + "?w=1600&auto=format&fit=crop";
  img.alt = images[currentIndex].title;
  title.innerText = images[currentIndex].title;
}

function nextImage() {
  currentIndex++;
  if (currentIndex >= images.length) {
    currentIndex = 0;
  }
  updateModalImage();
}

function prevImage() {
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = images.length - 1;
  }
  updateModalImage();
}

document.addEventListener("keydown", function(event) {
  const modalIsOpen = document.getElementById("modal").style.display === "flex";

  if (!modalIsOpen) return;

  if (event.key === "Escape") closeModal();
  if (event.key === "ArrowRight") nextImage();
  if (event.key === "ArrowLeft") prevImage();
});