// Ouvre ou ferme le menu déroulant des langues au clic
function toggleLangMenu() {
    const menu = document.getElementById("lang-menu");
    menu.classList.toggle("show");
}

// Ferme le menu déroulant si le visiteur clique ailleurs sur la page
window.addEventListener("click", function(event) {
    if (!event.target.matches('.lang-btn')) {
        const dropdown = document.getElementById("lang-menu");
        if (dropdown && dropdown.classList.contains('show')) {
            dropdown.classList.remove('show');
        }
    }
});

// Ouvre une photo de l'album en grand écran
function openLightbox(imgElement) {
    const lightbox = document.getElementById("photo-lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");

    lightboxImg.src = imgElement.src;
    lightboxCaption.textContent = imgElement.alt;
    lightbox.classList.add("show");
}

// Ferme la fenêtre d'agrandissement photo
function closeLightbox() {
    const lightbox = document.getElementById("photo-lightbox");
    if (lightbox) {
        lightbox.classList.remove("show");
    }
}

// Ferme aussi avec la touche Échap du clavier
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeLightbox();
    }
});
