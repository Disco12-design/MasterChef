import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const EmailContext = createContext();

const EmailContextProvider = (props) => {
  const url = import.meta.env.VITE_BACKEND_URL || "https://masterchef-backend-ld1h.onrender.com";
  const [token, setToken] = useState("");
  const [food_list, setFoodList] = useState([]);
  const [recipe_list, setRecipeList] = useState([]);
  const [contact_list, setContactList] = useState([]);


  const fetchFoodList = async () => {
    try {
      const response = await axios.get(url + "/api/food/list");
      setFoodList(response.data.data);
    } catch (error) {
      console.error("Error fetching food list:", error);
    }
  };

  const fetchRecipeList = async () => {
    try {
      const response = await axios.get(url + "/api/recipe/list");
      setRecipeList(response.data.data); 
    } catch (error) {
      console.error("Error fetching recipe list:", error);
    }
  };

    const fetchContactList = async () => {
    try {
      const response = await axios.get(url + "/api/contact/list");
      setContactList(response.data.data); 
    } catch (error) {
      console.error("Error fetching contact info:", error);
    }
  };


  useEffect(() => {
    async function loadData() {
      await fetchFoodList();
      await fetchRecipeList(); 
      await fetchContactList(); 

      const storedToken = localStorage.getItem("token");
      if (storedToken) {
        setToken(storedToken);
      }
    }
    loadData();
  }, []);

  const value = {
    url,
    token,
    setToken,
    food_list,
    setFoodList,
    recipe_list,
    setRecipeList,
    contact_list,
    setContactList
  };

  return (
    <EmailContext.Provider value={value}>
      {props.children}
    </EmailContext.Provider>
  );
};

export default EmailContextProvider;
