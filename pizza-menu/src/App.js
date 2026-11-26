import "./App.css";
import "./style.css";

const pizzaData = [
  {
    name: "Focaccia",
    ingredients: "Bread with italian olive oil and rosemary",
    price: 6,
    photoName: "pizzas/focaccia.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Margherita",
    ingredients: "Tomato and mozarella",
    price: 10,
    photoName: "pizzas/margherita.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Spinaci",
    ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
    price: 12,
    photoName: "pizzas/spinaci.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Funghi",
    ingredients: "Tomato, mozarella, mushrooms, and onion",
    price: 12,
    photoName: "pizzas/funghi.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Salamino",
    ingredients: "Tomato, mozarella, and pepperoni",
    price: 15,
    photoName: "pizzas/salamino.jpg",
    soldOut: true,
  },
  {
    name: "Pizza Prosciutto",
    ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
    price: 18,
    photoName: "pizzas/prosciutto.jpg",
    soldOut: false,
  },
];

function App() {
  return (
    <div className="container">
      <Header />
      <Menu />
      <Footer />
    </div>
  );
}

function Header() {
  return <h1 className="header">Fast React Pizza Co.</h1>;
}

function Menu() {
  return (
    <div className="menu">
      <h2>Our Menu</h2>

      <div className="pizza-container">
        <Pizza
          name="Pizza Funghi"
          ingredients="Cheese, Tomato "
          image="funghi.jpg"
        />

        <Pizza
          name="Pizza Focaccia"
          ingredients="Cheese, Tomato "
          image="focaccia.jpg"
        />

        <Pizza
          name="Pizza Margherita"
          ingredients="Cheese, Tomato "
          image="margherita.jpg"
        />

        <Pizza
          name="Pizza Spinaci"
          ingredients="Cheese, Tomato "
          image="spinaci.jpg"
        />
      </div>
    </div>
  );
}

function Pizza(props) {
  return (
    <div className="pizza">
      <img src={props.image} />
      <h3>{props.name}</h3>
      <p>{props.ingredients}</p>
    </div>
  );
}

function Footer() {}

export default App;
