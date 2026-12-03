import "./App.css";
import finditPic from "./assets/findit-pic.png";

function App() {

   function handleLostClick() {
    alert("Report a Lost Item clicked");
    
   }

   function handleFoundClick() {
    alert("Report a Found Item clicked")
   }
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
         
         <div className="button-group">
          <button type="button" className="lost-btn" onclick={handleLostClick}>
            Report a Lost Item

          </button>

          <button type="button" className="found-btn" onclick={handleFoundClick}>
            Report a Found Item

          </button>

         </div>
      </main>


      <footer className="footer">
        <p>
          ©️ 2026 FindIt. Designed with care in o'Fallon
        </p>
        
        </footer> 
    </div>
  );
}

export default App;