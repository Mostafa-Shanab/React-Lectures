import "./App.css";
import TheFooter from "./components/TheFooter/TheFooter";
import TheHeader from "./components/TheHeader/TheHeader";

function App() {
  return (
    <div className="app">
      <TheHeader />
      <section>
        <h2>Shanab React</h2>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae
          tenetur maiores repellat doloribus ex dignissimos, enim explicabo
          officiis recusandae itaque aliquam veritatis esse, fuga aliquid qui
          soluta? Neque, incidunt architecto.
        </p>
      </section>
      <TheFooter />
    </div>
  );
}

export default App;
