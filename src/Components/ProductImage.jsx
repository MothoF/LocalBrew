import React from 'react';
import ReactDOM from 'react-dom';
import '../Styles/ProductImageStyles.css';

export default function ProductImage(props){
    return (
        <img className='product' src={props.imageLink} alt={props.imageDescription}/>
    );
}