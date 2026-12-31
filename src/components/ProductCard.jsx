import { formatPrix } from "../utils/format";

const ProductCard = ({
  titre,
  prix,
  image,
  remise,
  stock,
  estFavori,
  onBasculerFavori,
  onAjouter,
}) => {
  return (
    <article className="carte">
      <button
        className={estFavori ? "coeur coeur--actif" : "coeur"}
        onClick={onBasculerFavori}
        aria-label="Ajouter aux favoris"
      >
        {estFavori ? "♥" : "♡"}
      </button>

      <img className="carte__image" src={image} alt={titre} />

      <div className="carte__badges">
        {remise > 10 && <span className="badge badge--promo">Promo</span>}
        {stock < 10 && <span className="badge badge--stock">Stock limité</span>}
      </div>

      <h3 className="carte__titre">{titre}</h3>
      <p className="carte__prix">{formatPrix(prix)}</p>

      <button className="carte__bouton" onClick={onAjouter}>
        Ajouter au panier
      </button>
    </article>
  );
};

export default ProductCard;