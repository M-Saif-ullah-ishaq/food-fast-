// import { render } from "@testing-library/react";
import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

const pizzaData = [
  {
    name: "Pizza Focaccia",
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
    soldOut: true,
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
function Header() {
  return (
    <div className="container">
      <header className="header">
        <h1>Food & Fast CO.</h1>
      </header>
    </div>
  );
}

function Menu() {
  const pizzas = pizzaData;
  const numpizza = pizzas.length;
  return (
    <div className="menu">
      {numpizza > 0 ? (
        <>
          <h2> OUR MENU </h2>
          <p>
            Authentic Italian cusine,6 creative dishes to shoose from.All from
            our stone oven, all organic ,all dilisious.
          </p>
          <ul className="pizzas">
            {pizzas.map((pizza) => (
              <Pizza pizzaobj={pizza} key={pizza.name} />
            ))}
          </ul>
        </>
      ) : (
        <p>
          sorry for the inconvinience.We're working on our menu.Please come
          later:)
        </p>
      )}
    </div>
  );
}
function Pizza({ pizzaobj }) {
  console.log(pizzaobj);
  // if (pizzaobj.soldOut) return null;

  return (
    <li className={`pizza ${pizzaobj.soldOut ? "sold-out" : ""}`}>
      <img src={pizzaobj.photoName} alt={pizzaobj.name} />
      <div>
        <h3>{pizzaobj.name}</h3>
        <p>{pizzaobj.ingredients}</p>
        <span>{pizzaobj.soldOut ? "Sold Out" : pizzaobj.price}</span>
      </div>
    </li>
  );
}

function Footer() {
  const hour = new Date().getHours();
  const openhour = "9";
  const closehour = "22";
  const isopen = hour >= openhour && hour <= closehour;
  console.log(new Date().getHours());
  return (
    <div className="footer">
      <div className="order">
        {isopen ? (
          <Order closehour={closehour} />
        ) : (
          <h3>
            sorry we are close:).come in between {openhour}:00 to {closehour}:00
          </h3>
        )}
      </div>
    </div>
  );
}
function Order({ closehour }) {
  return (
    <div>
      <h3> {`we are OPEN!come before ${closehour}:00`} </h3>
      <button className="btn" onClick={() => alert("thanks")}>
        order
      </button>
    </div>
  );
}
function App() {
  return (
    <>
      <Header />
      <Menu />
      <Footer />
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
