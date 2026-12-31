const ProductCard = () => {
  return (
    <article className="carte">
      <img
        className="carte__image"
        src="https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp"
        alt="Essence Mascara Lash Princess"
      />
      <h3 className="carte__titre">Essence Mascara Lash Princess</h3>
      <p className="carte__prix">9.99 €</p>
      <button className="carte__bouton">Ajouter au panier</button>
    </article>
  );
};

export default ProductCard;