import React, { useState } from 'react';
import './home.css';
import Header from '../../components/Header/Header';
import ExploreMenu from '../../components/ExploreMenu/Explore';
import FoodDisplay from '../../components/foodDisplay/foodDisplay';
import AppDownload from '../../components/AppDownload/AppDownload';

const Home = ({searchTerm,setsearchTerm}) => {
  const [category, setCategory] = useState('All');
  
  return (
    <div>
      <Header />
      
      <ExploreMenu category={category} setCategory={setCategory} />
      <FoodDisplay category={category}  searchTerm={searchTerm} />
      
      <AppDownload/>
    </div>
  );
};

export default Home;
