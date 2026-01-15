import RecipeList from "./components/RecipeList";
import "./components/styles.css";

function App() {
  return (
    <div className="recommended-section">
      <h2 className="section-title">
        <span>RECOMMENDED</span>
        <br />
        <em>Recipes</em>
      </h2>

      <RecipeList />
    </div>
  );
}

export default App;
