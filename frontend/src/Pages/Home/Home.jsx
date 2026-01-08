import React from 'react'
import './Home.css'
import Header from '../../Components/Header/Header'
// import ExploreMenu from '../../Components/ExploreMenu/ExploreMenu'
import FoodDisplay from '../../Components/FoodDisplay/FoodDisplay'
import Recipes from '../../Components/Recipes/Recipes'


const Home = () => {
  
  return (
    <div>
      <Header/>
      {/* <ExploreMenu/>  */}
      <FoodDisplay/>
      <Recipes/>
    </div>
  )
}

export default Home
