import React, { useContext } from 'react'
import useGet from '../Hooks/useGet'

export default function Profile() {
    const products = useGet('https://ecommerce.routemisr.com/api/v1/products')
    console.log('products', products);
    const brands = useGet('https://ecommerce.routemisr.com/api/v1/brands')
    console.log('brands', brands);
    const categories = useGet('https://ecommerce.routemisr.com/api/v1/categories')
    console.log('categories', categories);


    return (
        <>
            <h1 className='text-6xl'>hello</h1>
        </>
    )
}
