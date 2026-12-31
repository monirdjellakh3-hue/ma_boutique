
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import ProductCard from "./components/ProductCard.jsx";
import "./App.css";

const App = () => {
  return (
    <div className="app">
      <Header />
      <main>
        <div className="grille">
          <ProductCard />
          <ProductCard />
          <ProductCard />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
