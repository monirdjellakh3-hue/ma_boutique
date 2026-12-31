import { formatPrix } from "../utils/format";

const ProductCard = ({ titre, prix, image, remise, stock, onAjouter }) => {
  return (
    <article className="carte">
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