import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {

    const url = "https://food-del-backend-uvql.onrender.com";
    const [cartitem, setcartitem] = useState({});
    const [token, settoken] = useState("");
    const [food_list, setfood_list] = useState([]);

    const addtocart = async (itemid) => {

        if (!cartitem[itemid]) {
            setcartitem((prev) => ({ ...prev, [itemid]: 1 }))
        }
        else {
            setcartitem((prev) => ({ ...prev, [itemid]: prev[itemid] + 1 }))
        }
        if (token) {
            await axios.post(
                `${url}/api/cart/add`,
                { itemid },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
        }
    };

    const removetocard = async (itemid) => {
        setcartitem((prev) => ({ ...prev, [itemid]: prev[itemid] - 1 }))
        if (token) {
            await axios.post(url + `/api/cart/remove`, { itemid }, { headers: { authorization: `Bearer ${token}` } });
        }
    }

    const gettotal = () => {
        let total = 0;

        for (const item in cartitem) {
            const iteminfo = food_list.find(
                (product) => product._id?.toString() === item.toString()
            );

            if (iteminfo) {
                total += iteminfo.price * cartitem[item];
            }
        }
        return total;
    }

    const fetch_food = async () => {
        const fetchedfood = await axios.get(`${url}/api/food/find`);
        setfood_list(fetchedfood.data.data);
    };

    const fetch_cart = async (token) => {
        const fetchcarrt = await axios.post(url + `/api/cart/get`, {}, { headers: { authorization: `Bearer ${token}` } });
        console.log(fetchcarrt.data.data)
        setcartitem(fetchcarrt.data.data || {});
    }

    useEffect(() => {
        async function loaddata() {
            await fetch_food();
            const storetoken = localStorage.getItem("token")
            if (storetoken) {
                settoken(storetoken)
                await fetch_cart(storetoken);
            }
        }
        loaddata();
    }, [])

    const contextValue = {
        food_list,
        addtocart,
        removetocard,
        cartitem,
        setcartitem,
        gettotal,
        token,
        settoken,
        url
    }

    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    )
}

export default StoreContextProvider;
