import type { Produit } from "../types.ts";
import CarteProduit from "./CarteProduit.tsx";

type CatalogueProps = {
  produits: Produit[];
  onAjouter: (produit: Produit) => void;
  quantiteDans: (idProduit: number) => number;
};

function Catalogue({
  produits,
  onAjouter,
  quantiteDans,
}: CatalogueProps) {
  if (produits.length === 0) {
    return <p>Aucun produit ne correspond à votre recherche.</p>;
  }

  return (
    <div className="grille">
      {produits.map((produit) => (
        <CarteProduit
          key={produit.id}
          produit={produit}
          quantiteDansPanier={quantiteDans(produit.id)}
          onAjouter={onAjouter}
        />
      ))}
    </div>
  );
}

export default Catalogue;