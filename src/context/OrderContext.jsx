import { createContext, useContext, useState, useEffect } from "react";
import { collection, addDoc, getDocs, updateDoc, doc, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "../lib/firebase";

const OrderContext = createContext();

export const useOrders = () => useContext(OrderContext);

export const OrderProvider = ({ children }) => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Real-time subscription to orders
        const q = query(collection(db, "orders"), orderBy("createdAt", "desc"));
        const unsubscribe = onSnapshot(q, (querySnapshot) => {
            const ordersData = querySnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setOrders(ordersData);
            setLoading(false);
        }, (error) => {
            console.error("Error fetching orders:", error);
            setLoading(false);
        });

        return unsubscribe;
    }, []);

    const addOrder = async (orderData) => {
        try {
            await addDoc(collection(db, "orders"), {
                ...orderData,
                status: "Pending",
                createdAt: new Date()
            });
            return { success: true };
        } catch (error) {
            console.error("Error adding order:", error);
            return { success: false, error };
        }
    };

    const updateOrderStatus = async (orderId, newStatus) => {
        try {
            const orderRef = doc(db, "orders", orderId);
            await updateDoc(orderRef, { status: newStatus });
            return { success: true };
        } catch (error) {
            console.error("Error updating order:", error);
            return { success: false, error };
        }
    };

    const value = {
        orders,
        loading,
        addOrder,
        updateOrderStatus
    };

    return (
        <OrderContext.Provider value={value}>
            {children}
        </OrderContext.Provider>
    );
};
