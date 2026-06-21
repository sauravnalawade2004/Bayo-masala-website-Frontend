import React from "react"
import './ExploreMenu.css'
import { menu_list } from '../../assets/frontend_assets/assets'


const ExploreMenu = ({category, setCategory}) => {

    return (
        <div className="explore-menu" id="explore-menu">
            <h1>Explore our masalas</h1>
            <p className="explore-menu-text">Discover our premium collection of authentic spices and masalas. From traditional blends to specialty mixes, each product is crafted to bring authentic flavors and aromas to your kitchen.</p>
             <div className="explore-menu-list">
                { menu_list.map((item,index)=>{
                    return (
                        <div onClick={() =>setCategory(prev=>prev===item.menu_name?"All":item.menu_name)}  key={index} className="explore-menu-list-item">
                            <img className= {category===item.menu_name?"active":""} src= {item.menu_image} alt="menu-image"/>
                            <p>{item.menu_name}</p>
                        </div>
                    )
                })}
             </div>
             <hr />
        </div>
    )
}

export default ExploreMenu