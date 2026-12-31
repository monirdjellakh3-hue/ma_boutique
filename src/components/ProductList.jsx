import ProductCard from "./ProductCard";

const ProductList = ({ produits, favoris, onAjouter, onBasculerFavori }) => {
  if (produits.length === 0) {
    return <p className="vide">Aucun produit</p>;
  }

  return (
    <div className="grille">
      {produits.map((produit) => (
        <ProductCard
          key={produit.id}
          titre={produit.title}
          prix={produit.price}
          image={produit.thumbnail}
          remise={produit.discountPercentage}
          stock={produit.stock}
          estFavori={favoris.includes(produit.id)}
          onBasculerFavori={() => onBasculerFavori(produit.id)}
          onAjouter={() => onAjouter(produit)}
        />
      ))}
    </div>
  );
};

export default ProductList;