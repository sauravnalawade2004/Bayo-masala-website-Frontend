import React, { useContext } from "react";
import  './FoodDisplay.css'
import { StoreContext } from "../../context/storecontext";
import FoodItem from "../FoodItem/FoodItem";



const FoodDisplay = ({category}) => {

    const { food_list } = useContext(StoreContext)
      

    return (
        <div className="food-display" id="food-display">
            <h2>Premium masala products</h2>
              <div className = "food-display-list">
                {Array.isArray(food_list) && food_list.length > 0 ? (
                  food_list.map((item,index) => {
                    if (category==="All" || category===item.category ){
                        return <FoodItem key={index} id={item._id} name={item.name} description={item.description} price={item.price} image={item.image} weight={item.weight}/>
                    }
                 })
                ) : (
                  <p>Loading products...</p>
                )}
              </div>
        </div>
    )
}

export default FoodDisplay;