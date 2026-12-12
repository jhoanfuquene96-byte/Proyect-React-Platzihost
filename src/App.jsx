
import Header from "./components/Header";
import Hero from "./components/Hero";
import SearchBox from "./components/SearchBox";
import PropertyList from "./components/PropertyList";

function App() {
  return (
    <div className="app">

      <Header />

      <main className="main-content">

        <Hero />

        <SearchBox />

        <PropertyList />

      </main>

    </div>
  );
}

export default App;
