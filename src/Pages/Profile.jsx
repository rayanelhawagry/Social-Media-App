import React, { useContext, useEffect, useMemo, useRef, useState } from 'react'
import useGet from '../Hooks/useGet'
import { Button } from '@heroui/react';

export default function Profile() {
    // const products = useGet('https://ecommerce.routemisr.com/api/v1/products')
    // console.log('products', products);
    // const brands = useGet('https://ecommerce.routemisr.com/api/v1/brands')
    // console.log('brands', brands);
    // const categories = useGet('https://ecommerce.routemisr.com/api/v1/categories')
    // console.log('categories', categories);

    const [counter1, setCounter1] = useState(0)
    const [counter2, setCounter2] = useState(0)
    // const [isEven, setIsEven] = useState(null)
    // const [numOfRerenders, setNumOfRerenders] = useState(0)
    let numOfRerenders = useRef(0)

    // function isEven() {
    //     console.log('call');
    //     return counter1 % 2 == 0
    // }

    // useEffect(() => {
    //     console.log('call');
    //     setIsEven(counter1 % 2 == 0)
    // }, [counter1])

    let isEven = useMemo(() => {
        console.log('call');
        return counter1 % 2 == 0
    }, [counter1])

    useEffect(() => {
        numOfRerenders.current++
        console.log(myInput.current.value);
        // setNumOfRerenders(numOfRerenders + 1)
    })

    let myInput = useRef()


    return (
        <>
            <div className="grid grid-cols-4 relative size-40">
                <div className='absolute bottom-0 left-0'>
                    <h1>Counter 1: {counter1}</h1>
                    <Button onPress={() => setCounter1(counter1 + 1)}>Increase</Button>
                    <h1>{isEven ? 'Even' : 'Odd'}</h1>
                    <h1>Num Of Rerenders: {numOfRerenders.current}</h1>
                </div>
                <div className='absolute bottom-0 left-100 size-22'>
                    <h1>Counter 2: {counter2}</h1>
                    <Button onPress={() => setCounter2(counter2 + 1)}>Increase</Button>
                    <input className='border' ref={myInput} />
                </div>
            </div>
        </>
    )
}
