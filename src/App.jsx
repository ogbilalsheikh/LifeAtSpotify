import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Men from "./pages/Men";
import Kids from "./pages/Kids";
import Baby from "./pages/Baby";

const App = () => {
  return (
    <>
      <main className="bg-black">
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Men" element={<Men />} />
          <Route path="/Kids" element={<Kids />} />
          <Route path="/Baby" element={<Baby />} />
        </Routes>
      </main>
    </>
  );
};

export default App;
