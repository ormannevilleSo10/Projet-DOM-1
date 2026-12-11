// ===== Panier d'achat : quantité, suppression, "j'aime" et total =====
// Sélecteurs utilisés (à adapter si ton HTML utilise d'autres noms de classes) :
//   .card            -> un article du panier
//   .fa-plus-circle  -> bouton "+"
//   .fa-minus-circle -> bouton "-"
//   .quantity        -> quantité affichée
//   .unit-price      -> prix unitaire (ex : "100 $")
//   .fa-trash-alt    -> bouton supprimer
//   .fa-heart        -> bouton "j'aime"
//   .total           -> prix total du panier

document.addEventListener("DOMContentLoaded", () => {
    const totalEl = document.querySelector(".total");

    // Convertit un texte comme "100 $" ou "12,50 €" en nombre
    function lirePrix(texte) {
        return parseFloat(texte.replace(",", ".").replace(/[^\d.]/g, "")) || 0;
    }

    // 4. Recalcule le total à partir des articles encore présents
    function mettreAJourTotal() {
        let total = 0;
        document.querySelectorAll(".card").forEach((card) => {
            const prixEl = card.querySelector(".unit-price");
            const qteEl = card.querySelector(".quantity");
            if (!prixEl || !qteEl) return;
            total += lirePrix(prixEl.textContent) * (parseInt(qteEl.textContent, 10) || 0);
        });
        if (totalEl) totalEl.textContent = total + " $";
    }

    // Un seul écouteur pour tous les boutons (délégation d'événements)
    document.addEventListener("click", (e) => {
        const card = e.target.closest(".card");
        if (!card) return;
        const qteEl = card.querySelector(".quantity");

        // 1. Bouton "+"
        if (e.target.closest(".fa-plus-circle")) {
            qteEl.textContent = (parseInt(qteEl.textContent, 10) || 0) + 1;
        }
        // 1. Bouton "-" (jamais en dessous de 0)
        else if (e.target.closest(".fa-minus-circle")) {
            const qte = parseInt(qteEl.textContent, 10) || 0;
            if (qte > 0) qteEl.textContent = qte - 1;
        }
        // 2. Supprimer l'article
        else if (e.target.closest(".fa-trash-alt")) {
            card.remove();
        }
        // 3. Aimer l'article : le cœur passe au rouge, puis revient à sa couleur
        else if (e.target.closest(".fa-heart")) {
            const coeur = e.target.closest(".fa-heart");
            coeur.classList.toggle("liked");
            coeur.style.color = coeur.classList.contains("liked") ? "red" : "";
            return; // le total ne change pas
        } else {
            return;
        }

        mettreAJourTotal();
    });

    mettreAJourTotal();
});