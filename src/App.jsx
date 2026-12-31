import { useState } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Section from "./components/Section.jsx";
import ProductList from "./components/ProductList.jsx";
import produits from "./data/produits.js";
import "./App.css";

const App = () => {
  const [panier, setPanier] = useState([]);

  const ajouterAuPanier = (produit) => {
    setPanier((precedent) =>
      precedent.some((p) => p.id === produit.id)
        ? precedent
        : [...precedent, produit]
    );
  };

  return (
    <div className="app">
      <Header nombreArticles={panier.length} />
      <main>
        <Section titre="Nos produits">
          <ProductList produits={produits} onAjouter={ajouterAuPanier} />
        </Section>
      </main>
      <Footer />
    </div>
  );
};

export default App;