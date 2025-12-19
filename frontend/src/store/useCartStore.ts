//@ts-nocheck
import { create } from "zustand";
import { persist } from "zustand/middleware";

// const { user } = useUser()

export const useCartStore = create(
    persist(
        (set, get) => ({
            cart: [],

            // syncwithDB: async (cart) => {
            //     try {
            //         await fetch("http://localhost:5000/api/cart", {
            //             method: "POST",
            //             headers: { "Content-Type": "application/json" },
            //             body: JSON.stringify({ userId: user.id, cart }),
            //         });

            //     }
            //     catch(err) { console.error("Failed to sync cart:", err); }
            // },

            addToCart: (item) => {
                if (!item || !item.id) {
                    console.warn("addToCart called without valid item:", item);
                    return;
                }
                const cart = get().cart;
                const exists = cart.find((i) => i.id === item.id);
                if (exists) {
                    set({
                        cart: cart.map((p) =>
                            p.id === item.id ? { ...p, quantity: p.quantity + 1 } : p
                        )
                    })
                }
                else {
                    const updated = [...cart, { ...item, quantity: 1 }];
                    set({ cart: updated });
                }
            },

            decrement: (item) => {
                const cart = get().cart;
                set({
                    cart: cart.map((p) =>
                        p.id === item.id ? { ...p, quantity: p.quantity - 1 } : p
                    )
                })
            },

            removeitem: (item) => {
                const cart = get().cart;
                set({
                    cart: cart.filter((p) => p.id != item.id)
                })
            }


        })));
