import React, { useState } from 'react';
import { FaStar } from 'react-icons/fa';
import { FaPlus } from "react-icons/fa6";
import { FaMinus } from "react-icons/fa6";
import { FaRegHeart } from "react-icons/fa";
import { GoArrowRight } from 'react-icons/go';
import RelatedProduct from '../RelatedProduct/RelatedProduct';

const products = [
    {
        image: '/product_details_4.png',
        title: 'classic vanilla ice cream',
        price: 5.99,
    },
    {
        image: '/product_details_2.png',
        title: 'strawberry swirl',
        price: 4.99,
    },
    {
        image: '/product_details_3.png',
        title: 'chocolate chip cookie dough',
        price: 6.49,
    },
    {
        image: '/product_details_4.png',
        title: 'almond joy sundae',
        price: 5.99,
    },
];

const relatedProducts = [
    {
        image: '/related_product_1.png',
        title: 'almond joy sundae',
        rating: 5,
        price: '$5.99',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic, commodi...',
        bg: 'ffeff0'
    },
    {
        image: '/related_product_2.png',
        title: 'berry sorbet',
        rating: 4,
        price: '$4.99',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic, commodi...',
        bg: 'ffeff0'
    },
    {
        image: '/related_product_3.png',
        title: 'chocolate chip cookie dough',
        rating: 4.5,
        price: '$6.49',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic, commodi...',
        bg: 'ffeff0'
    },
    {
        image: '/related_product_4.png',
        title: 'almond joy sundae',
        rating: 5,
        price: '$5.99',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic, commodi...',
        bg: 'ffeff0'
    },
];

const ProductDetailsCard = () => {
    const [activeProduct, setActiveProduct] = useState(0);
    const [quantity, setQuantity] = useState(1);

    // handle decrease 
    const decrease = () => {
        if (quantity > 1) {
            setQuantity(quantity - 1);
        }
    };

    // handle increase 
    const increase = () => {
        setQuantity(quantity + 1);
    };

    // ✅ Add to Cart
    const addToCart = () => {
        const product = {
            id: activeProduct,
            name: products[activeProduct].title,
            price: Number(products[activeProduct].price),
            image: products[activeProduct].image,
            quantity: Number(quantity),
        };

        // read cart from localStorage
        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        // check if product already exists in cart (by id)
        const existingIndex = cart.findIndex((c) => c.id === product.id);
        if (existingIndex !== -1) {
            // update quantity (ensure numeric)
            cart[existingIndex].quantity = Number(cart[existingIndex].quantity) + Number(product.quantity);
        } else {
            cart.push(product);
        }

        // ensure shipping value stored (so OrderSummary can read it if it looks into localStorage)
        localStorage.setItem("cart", JSON.stringify(cart));
        localStorage.setItem("shipping", JSON.stringify(2)); // شحن ثابت 2

        alert("✅ المنتج انضاف لعربة التسوق!");
    };

    return (
        <div className='w-full py-[130px]'>
            <div className="lg:container mx-auto">
                <div className="flex items-center justify-between gap-10">

                    {/* product image wrapper  */}
                    <div className='flex items-center gap-8 max-w-[600px] w-full '>
                        <div className="flex flex-col gap-6">
                            {products?.map((product, index) => (
                                <div
                                    onClick={() => setActiveProduct(index)}
                                    key={index}
                                    className={`max-w-[100px] m-h-[100px] w-full h-full p-2 flex items-center justify-center border-2 rounded-xl cursor-pointer ${index === activeProduct ? 'border-[#f83d8e]' : 'border-white'}`}
                                >
                                    <img
                                        src={product?.image}
                                        className='max-w-[90px] min-h-[90px] w-full h-full rounded-xl'
                                        alt={`product_${index + 1}`}
                                    />
                                </div>
                            ))}
                        </div>
                        <div className='max-w-[480px] w-full min-h-[571px] h-full bg-[#ffeff0] flex items-center justify-center rounded-2xl'>
                            <img
                                src={products[activeProduct].image}
                                className='max-w-[400px] w-full max-h-[300px] h-full'
                                alt=""
                            />
                        </div>
                    </div>

                    {/* product info wrapper  */}
                    <div className='flex flex-col gap-6 max-w-[700px] w-full'>
                        <div className="flex items-center gap-2 5">
                            <span className="text-[#fbab2a]"><FaStar /></span>
                            <span className="text-[#fbab2a]"><FaStar /></span>
                            <span className="text-[#fbab2a]"><FaStar /></span>
                            <span className="text-[#fbab2a]"><FaStar /></span>
                            <span className="text-[#fbab2a]"><FaStar /></span>
                            <span className='text-xl font-archivo text-[#0f0200] font-semibold'>(4.9/5)</span>
                        </div>
                        <h3 className='text-3xl text-[#212529] font-archivo font-bold capitalize'>
                            {products[activeProduct].title}
                        </h3>
                        <p className='text-3xl text-[#683292] font-archivo font-bold'>
                            ${products[activeProduct].price}
                        </p>
                        <p className='text-lg text-[#646464] font-archivo font-normal'>
                            Neque porro reisquam est aui Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        </p>

                        {/* add to cart wrapper  */}
                        <div className="flex items-center gap-12">
                            <div className="flex items-center justify-between max-w-[200px] w-full h-[53px] border border-[#e3e4e5] rounded-3xl px-6">
                                {/* decrease quantity  */}
                                <button onClick={decrease} className='bg-none cursor-pointer border-r-2 pr-2 border-[#e3e4e5] h-full'>
                                    <FaMinus size={'1.5rem'} color='black' />
                                </button>
                                <span className='text-2xl text-black'>{quantity}</span>
                                {/* increase quantity  */}
                                <button onClick={increase} className='bg-none cursor-pointer border-l-2 pl-2 border-[#e3e4e5] h-full'>
                                    <FaPlus size={'1.5rem'} color='black' />
                                </button>
                            </div>

                            {/* ✅ زر Add to Cart */}
                            <button
                                type='button'
                                onClick={addToCart}
                                className='max-w-[200px] w-full h-[62px] rounded-4xl bg-[#f83d8e] text-xl text-white font-archivo font-semibold capitalize cursor-pointer flex justify-center items-center gap-4'
                            >
                                add to cart <GoArrowRight size={'1.5rem'} />
                            </button>
                        </div>

                        <div className="flex items-center gap-12 mt-4">
                            <button className='text-xl text-[#787878] font-archivo font-medium capitalize flex items-center justify-center gap-3 cursor-pointer'>
                                <FaRegHeart color='#787878' size={'1.5rem'} /> add to wishlist
                            </button>
                            <button className='text-xl text-[#787878] font-archivo font-medium capitalize cursor-pointer'>compare</button>
                        </div>
                    </div>
                </div>

                {/* Related Products */}
                <div className='pt-[130px]'>
                    <div className="flex items-center justify-center gap-6 flex-col mb-16">
                        <h3 className='text-5xl text-[#0f0200] font-berkshire-heading font-normal capitalize'>
                            Related <span className='text-[#f83d8e]'>Products</span>
                        </h3>
                        <p className='text-xl text-[#646464] font-archivo font-normal'>
                            Choose from some of related products
                        </p>
                    </div>
                    <div className='grid grid-cols-4 gap-8'>
                        {relatedProducts?.map((product, index) => (
                            <RelatedProduct key={index} card={product} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailsCard;
