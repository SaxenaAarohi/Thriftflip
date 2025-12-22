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
import synctoDB from "./helper/synctodb";
import SellerHome from "./components/SellerHome";
import CheckRole from "./components/CheckRole";


const App = () => {

  const { user } = useUser();
  const cart = useCartStore((state) => state.cart);
  const setCart = useCartStore((state) => state.setCart);
  const clearcart = useCartStore((state) => state.clearcart);

  useEffect(() => {
    async function handlelogin() {
      const res = await fetch(`http://localhost:5000/api/cart/${user?.id}`);
      const dbcart = await res.json();

      if (cart.length > 0 && dbcart.length === 0)
        synctoDB(user?.id, cart);

      else {
        const normalized = dbcart.map(item => ({
          ...item.product,
          quantity: item.quantity
        }));
        
        setCart(normalized);
      }
    }
    if(user) {
      handlelogin();
    }
    else {
      clearcart();
    }
  }, [user]);

  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/seller" element={<SellerHome />} />
          <Route path="/checkrole" element={<CheckRole />} />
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
