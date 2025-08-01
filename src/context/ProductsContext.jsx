import axios from "axios";
import { createContext, useEffect, useState } from "react";

export const ProductsContext = createContext()


const ProductsProvider = ({children}) => {
    const [Products , setProducts] = useState([])

    const fetchData = async () => {
    try {
      const response = await axios.get('https://fakestoreapi.com/products');
      setProducts(response.data); // Logs the actual data
    } catch (error) {
      console.error('Error fetching data:', error); // Proper error logging
    }
  };
useEffect(()=>{
    fetchData ()
} ,[]);




return(
    <ProductsContext.Provider value={{Products}}>
    {children}
</ProductsContext.Provider>
)

}

export default ProductsProvider ;