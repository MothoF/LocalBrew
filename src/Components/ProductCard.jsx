import React from 'react';
import ReactDOM from 'react-dom';
import ProductImage from './ProductImage';
import '../Styles/ProductCardStyles.css';

function productDetails(props){
    if (props.product.name == ""){
        return props.product.class;
    }
    return props.product.name;
}

export default function ProductCard(props){
    return (
        <div className='productCard'>
            <ProductImage key={props.product.id} imageLink={props.product.link} imageDescription={props.product.description} />
            <p>{productDetails(props)}</p>
            <p>R {props.price} <span className='AddToCartBtn'>+</span></p>
        </div>
    );
}