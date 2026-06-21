import React, { useState } from "react";
import './Home.css'
import Header from "../../components/Header/Header";
import ExploreMenu from "../../components/Exploremenu/Exploremenu";
import FoodDisplay from "../../components/FoodDisplay/FoodDisplay";
import Recommendations from "../../components/Recommendations/Recommendations";
import AppDownload from "../../components/app-download/app-download";


const Home = () => {

    const [category, setCategory] = useState("All");
    

    return (
        <div>
         <Header/>
         <ExploreMenu category={category} setCategory={setCategory}/>
         <Recommendations />
         <FoodDisplay category={category} />
         <AppDownload />
        </div>
    )
};

export default Home;