import type { Produit } from "../types.ts";
import { formatPrix } from "../outils.ts";

type CarteProduitProps = {
  produit: Produit;
  quantiteDansPanier: number;
  onAjouter: (produit: Produit) => void;
};

function CarteProduit({
  produit,
  quantiteDansPanier,
  onAjouter,
}: CarteProduitProps) {
  const stockAtteint = quantiteDansPanier >= produit.stock;

  return (
    <article className="carte">
      <h3>{produit.nom}</h3>

      <p className="prix">{formatPrix(produit.prix)}</p>

      <p>Stock disponible : {produit.stock - quantiteDansPanier}</p>

      <button
        type="button"
        disabled={stockAtteint}
        onClick={() => onAjouter(produit)}
      >
        {stockAtteint ? "Stock atteint" : "Ajouter au panier"}
      </button>
    </article>
  );
}

export default CarteProduit;