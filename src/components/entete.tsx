
type EnteteProps = {
  nombreArticles: number;
};

function Entete({ nombreArticles }: EnteteProps) {
  return (
    <header className="entete">
      <h1>Mini-boutique</h1>

      <p>
        Panier :
        {nombreArticles > 0 && (
          <span className="badge-panier">
            {nombreArticles}
          </span>
        )}
      </p>
    </header>
  );
}

export default Entete;
