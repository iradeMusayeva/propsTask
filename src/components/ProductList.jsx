import React, { useEffect, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import ProductItem from './ProductItem'
import { Navigation } from 'swiper/modules'

const ProductList = () => {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then((response) => {
                if (!response.ok) throw new Error('Şəbəkə xətası')
                return response.json()
            })
            .then((data) => {
                setProducts(data)
                setLoading(false)
            })
            .catch((err) => {
                setError(err.message)
                setLoading(false)
            })
    }, [])

    if (loading) return <div>Yüklənir...</div>
    if (error) return <div>Xəta: {error}</div>

    return (
        <Swiper
            spaceBetween={20}
            slidesPerView={3}
            navigation={true}
            modules={[Navigation]}
            className="mySwiper"
        >
            {products.map((p) => (
                <SwiperSlide key={p.id}>
                    <ProductItem
                        image={p.image}
                        title={p.title}
                        description={p.description}
                        price={p.price}
                        id={p.id}
                    />
                </SwiperSlide>
            ))}
        </Swiper>
    )
}

export default ProductList
