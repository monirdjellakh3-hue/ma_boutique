import { formatPrix } from "../utils/format";

const ProductCard = ({ titre, prix, image }) => {
  return (
    <article className="carte">
      <img className="carte__image" src={image} alt={titre} />
      <h3 className="carte__titre">{titre}</h3>
      <p className="carte__prix">{formatPrix(prix)}</p>
      <button className="carte__bouton">Ajouter au panier</button>
    </article>
  );
};

export default ProductCard;