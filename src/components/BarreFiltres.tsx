import type { Categorie, Tri } from "../types.ts";

type BarreFiltresProps = {
  recherche: string;
  categorie: Categorie | "toutes";
  tri: Tri;
  onRechercheChange: (recherche: string) => void;
  onCategorieChange: (categorie: Categorie | "toutes") => void;
  onTriChange: (tri: Tri) => void;
};

function BarreFiltres({
  recherche,
  categorie,
  tri,
  onRechercheChange,
  onCategorieChange,
  onTriChange,
}: BarreFiltresProps) {
  return (
    <div className="filtres">
      <input
        type="search"
        placeholder="Rechercher un produit"
        value={recherche}
        onChange={(e) => onRechercheChange(e.target.value)}
      />

      <select
        value={categorie}
        onChange={(e) =>
          onCategorieChange(e.target.value as Categorie | "toutes")
        }
      >
        <option value="toutes">Toutes les catégories</option>
        <option value="vetements">Vêtements</option>
        <option value="chaussures">Chaussures</option>
        <option value="accessoires">Accessoires</option>
        <option value="maison">Maison</option>
      </select>

      <select
        value={tri}
        onChange={(e) => onTriChange(e.target.value as Tri)}
      >
        <option value="aucun">Aucun tri</option>
        <option value="nom">Nom (A à Z)</option>
        <option value="prix-croissant">Prix croissant</option>
        <option value="prix-decroissant">Prix décroissant</option>
      </select>
    </div>
  );
}

export default BarreFiltres;