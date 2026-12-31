import { useState } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Section from "./components/Section.jsx";
import ProductList from "./components/ProductList.jsx";
import Panier from "./components/Panier.jsx";
import CategoryFilter from "./components/CategoryFilter.jsx";
import produits, { categories } from "./data/produits.js";
import "./App.css";

const App = () => {
  const [panier, setPanier] = useState([]);
  const [favoris, setFavoris] = useState([]);
  const [categorie, setCategorie] = useState("tous");

  const ajouterAuPanier = (produit) => {
    setPanier((precedent) =>
      precedent.some((p) => p.id === produit.id)
        ? precedent
        : [...precedent, produit]
    );
  };

  const supprimerDuPanier = (id) => {
    setPanier((precedent) => precedent.filter((p) => p.id !== id));
  };

  const basculerFavori = (id) => {
    setFavoris((precedent) =>
      precedent.includes(id)
        ? precedent.filter((f) => f !== id)
        : [...precedent, id]
    );
  };

  const produitsAffiches =
    categorie === "tous"
      ? produits
      : produits.filter((produit) => produit.category === categorie);

  return (
    <div className="app">
      <Header nombreArticles={panier.length} />

      <main>
        <Section titre="Catégories">
          <CategoryFilter
            categories={categories}
            categorieActive={categorie}
            onChoisir={setCategorie}
          />
        </Section>

        <Section titre="Nos produits">
          <ProductList
            produits={produitsAffiches}
            favoris={favoris}
            onAjouter={ajouterAuPanier}
            onBasculerFavori={basculerFavori}
          />
        </Section>

        <Section titre="Mon panier">
          <Panier articles={panier} onSupprimer={supprimerDuPanier} />
        </Section>
      </main>

      <Footer />
    </div>
  );
};

export default App;