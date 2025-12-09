import React from 'react'
import { Link } from 'react-router-dom'
import "../components/proItem.scss"

const ProductItem = ({ image, title, description, price, id }) => {
    return (
        <section>
            <div className='container proItem'>
                <Link to={`/products/${id}`}>
                    <img src={image} alt={title} />
                </Link>
                <h1>{title}</h1>
                <p>{description}</p>
                <span>{price}</span>
            </div >
        </section>
    )
}

export default ProductItem

