const cards = document.querySelectorAll(".project-card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.boxShadow = "0 15px 40px rgba(0,229,255,0.2)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.boxShadow = "none";

    });

});