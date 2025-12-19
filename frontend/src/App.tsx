//@ts-nocheck
"use client"
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import CartPage from "./components/CartPage";
import Sign_up from "./components/Sign_up";
import Login from "./components/Login";
import Complete_profile from "./components/Complete-profile";
import { useEffect } from "react";
import { useUser } from "@clerk/clerk-react";
import { useCartStore } from "./store/useCartStore";


const App = () => {

    const { user } = useUser(); 
   
  const cart = useCartStore((state) => state.cart);

  useEffect(() => {
    if (user && cart.length > 0) {
         const syncCart = async () => {
  
        try {
          const res = await fetch("http://localhost:5000/api/cart", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ userId: user.id, cart }),
          });
          const data = await res.json();
          console.log("Cart synced:", data);

        } catch (err) {
          console.error("Failed to sync cart:", err);
        }
      };

      syncCart();
    }
  }, [user]);

  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/signup" element={<Sign_up />} />
          <Route path="/login" element={<Login />} />
          <Route path="/complete_profile" element={<Complete_profile />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
