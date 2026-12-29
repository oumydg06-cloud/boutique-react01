import type { LignePanier } from "../types.ts";
import { totalPanier } from "../panier.ts";
import { formatPrix } from "../outils.ts";

type PanierProps = {
  lignes: LignePanier[];
  onRetirer: (idProduit: number) => void;
  onChangerQuantite: (idProduit: number, ecart: number) => void;
  onVider: () => void;
};

function Panier({
  lignes,
  onRetirer,
  onChangerQuantite,
  onVider,
}: PanierProps) {
  return (
    <aside className="panier">
      <h2>Mon panier</h2>
      {lignes.length > 0 && (
  <button type="button" onClick={onVider}>
    Vider le panier
  </button>
)}

      {lignes.length === 0 ? (
        <p>Votre panier est vide.</p>
      ) : (
        <ul>
          {lignes.map((ligne) => (
            <li key={ligne.produit.id}>
              {ligne.produit.nom} :{" "}
              {formatPrix(ligne.produit.prix * ligne.quantite)}

              <button
                type="button"
                onClick={() =>
                  onChangerQuantite(ligne.produit.id, -1)
                }
              >
                −
              </button>

              <strong> {ligne.quantite} </strong>

              <button
                type="button"
                onClick={() =>
                  onChangerQuantite(ligne.produit.id, 1)
                }
              >
                +
              </button>

              <button
                type="button"
                onClick={() => onRetirer(ligne.produit.id)}
              >
                Retirer
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="total">
        Total : <strong>{formatPrix(totalPanier(lignes))}</strong>
      </p>
    </aside>
  );
}

export default Panier;