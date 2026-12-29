import { useState } from "react";
import type { Categorie, LignePanier, Produit, Tri } from "./types.ts";

import Entete from "./components/entete.tsx";
import Catalogue from "./components/Catalogue.tsx";
import Panier from "./components/Panier.tsx";
import BarreFiltres from "./components/BarreFiltres.tsx";
import { catalogue } from "./catalogue.ts";

import {
  ajouterAuPanier,
  retirerDuPanier,
  changerQuantite,
  nombreArticles,
  quantiteDans,
} from "./panier.ts";

function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);
  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState<Categorie | "toutes">("toutes");
  const [tri, setTri] = useState<Tri>("aucun");
  

  function ajouter(produit: Produit) {
    setPanier((ancienPanier) =>
      ajouterAuPanier(ancienPanier, produit)
    );
  }

  function retirer(idProduit: number) {
    setPanier((ancienPanier) =>
      retirerDuPanier(ancienPanier, idProduit)
    );
  }

  function modifierQuantite(idProduit: number, ecart: number) {
    setPanier((ancienPanier) =>
      changerQuantite(ancienPanier, idProduit, ecart)
    );
  }
  function viderPanier() {
  const confirmation = window.confirm(
    "Voulez-vous vraiment vider votre panier ?"
  );

  if (confirmation) {
    setPanier([]);
  }
} 

  const texte = recherche.trim().toLowerCase();

  const produitsFiltres = catalogue.filter((produit) => {
    const correspondRecherche = produit.nom.toLowerCase().includes(texte);

    const correspondCategorie =
      categorie === "toutes" || produit.categorie === categorie;

    return correspondRecherche && correspondCategorie;
  });

  const produitsAffiches = [...produitsFiltres];

  if (tri === "nom") {
    produitsAffiches.sort((a, b) => a.nom.localeCompare(b.nom));
  } else if (tri === "prix-croissant") {
    produitsAffiches.sort((a, b) => a.prix - b.prix);
  } else if (tri === "prix-decroissant") {
    produitsAffiches.sort((a, b) => b.prix - a.prix);
  }

  return (
    <>
      <Entete nombreArticles={nombreArticles(panier)} />

      <main className="page">
        <section>
          <BarreFiltres
            recherche={recherche}
            categorie={categorie}
            tri={tri}
            onRechercheChange={setRecherche}
            onCategorieChange={setCategorie}
            onTriChange={setTri}
          />

          <Catalogue
            produits={produitsAffiches}
            onAjouter={ajouter}
            quantiteDans={(idProduit) => quantiteDans(panier, idProduit)}
          />
        </section>

        <Panier
          lignes={panier}
          onRetirer={retirer}
          onChangerQuantite={modifierQuantite}
          onVider={viderPanier}
        />
      </main>
    </>
  );
}

export default App;