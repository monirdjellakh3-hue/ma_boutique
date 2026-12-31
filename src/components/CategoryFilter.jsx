const CategoryFilter = ({ categories, categorieActive, onChoisir }) => {
  const choix = ["tous", ...categories];

  return (
    <div className="filtre">
      {choix.map((categorie) => (
        <button
          key={categorie}
          className={
            categorie === categorieActive
              ? "filtre__bouton filtre__bouton--actif"
              : "filtre__bouton"
          }
          onClick={() => onChoisir(categorie)}
        >
          {categorie === "tous" ? "Tous" : categorie}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;