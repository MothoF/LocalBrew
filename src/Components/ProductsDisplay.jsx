import React from 'react';
import ReactDOM from 'react-dom';
import ProductCard from './ProductCard';
import '../Styles/ProductsDisplayStyles.css';

export default function ProductsDisplay(props){
    return(
        <div className='productsDisplay'>
            {props.data.map(product => {
                    return <ProductCard product = {product} />
            })}
        </div>
    );
}