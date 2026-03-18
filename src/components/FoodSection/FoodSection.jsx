import React, { use, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import SingleFood from "../SingleFood/SingleFood";
import Cart from "../Cart/Cart";

const FoodSection = ({ foodDataRes }) => {
  const data = use(foodDataRes);
  const foods = data.meals;

  const [cart, setCart] = useState([]);

  const addToCart = (foodData) => {
    setCart([...cart, foodData]);
  };

  const handleOrder = () => {
    setCart([]);
    toast.success("Order Completed!");
  };

  return (
    <div className="Foods-container-parent">
      <div style={{ width: "75%" }} className="food-container">
        {foods.map((food) => (
          <SingleFood addToCart={addToCart} food={food}></SingleFood>
        ))}
      </div>

      <div style={{ backgroundColor: "aquamarine", width: "25%" }}>
        <h1>Cart</h1>
        <Cart cart={cart}></Cart>
        <button onClick={handleOrder}>Order</button>
      </div>
      <ToastContainer />
    </div>
  );
};

export default FoodSection;
