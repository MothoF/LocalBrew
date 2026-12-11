import { useState } from 'react';
import React from 'react';
import ReactDOM from 'react-dom';
import './App.css'
import SearchBar from './Components/SearchBar';
import ProductCard from './Components/ProductCard';
import data from './Repository/AppData.json';
import ProductsDisplay from './Components/ProductsDisplay';

function App() {
    return (
        <>
            <SearchBar className="search" DisplayText="Browse your favourite coffee..."/>
            <ProductsDisplay data = {data} />
        </>
    );
}

export default App
