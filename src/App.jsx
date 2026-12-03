import "./App.css";
import finditPic from "./assets/findit-pic.png";

function App() {
  return (
    <div className="page">
      <header className="header">
        <span className="logo">FindIt</span>
      </header>

      <main className="main">
        <img
          src={finditPic}
          alt="Community members sharing lost and found boxes"
          className="findit-image"
        />
      </main>
    </div>
  );
}

export default App;