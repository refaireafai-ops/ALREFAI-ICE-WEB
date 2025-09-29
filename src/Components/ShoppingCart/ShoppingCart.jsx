import React, { useState, useEffect } from 'react';
import Broadcom from './../Broadcom/Broadcom';
import OrderSummary from '../OrderSummary/OrderSummary';
import CartItem from '../CartItem/CartItem';
import { Link } from 'react-router';
import { GoArrowLeft } from 'react-icons/go';

const initialCartItems = [];

const ShoppingCart = () => {
    const [cartItems, setCartItems] = useState(initialCartItems);
    const [subtotal, setSubtotal] = useState(0);
    const [shipping, setShipping] = useState(2); // شحن ثابت 2
    const [grandTotal, setGrandTotal] = useState(0);

    // جلب البيانات من localStorage عند فتح الصفحة
    useEffect(() => {
        const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
        setCartItems(storedCart);

        // ضع قيمة الشحن في localStorage (احتياطي لو OrderSummary يقرأ من هناك)
        localStorage.setItem("shipping", JSON.stringify(2));
    }, []);

    // حساب subtotal & grandTotal عند أي تغيير في cartItems أو shipping
    useEffect(() => {
        const sub = cartItems.reduce((acc, item) => {
            const price = Number(item.price) || 0;
            const qty = Number(item.quantity) || 0;
            return acc + price * qty;
        }, 0);
        setSubtotal(sub);
        setGrandTotal(sub + Number(shipping));
    }, [cartItems, shipping]);

    const handleQuantityChange = (index, action) => {
        const updateItems = [...cartItems];
        if (action === 'increase') {
            updateItems[index].quantity = Number(updateItems[index].quantity) + 1;
        } else if (action === 'decrease' && updateItems[index].quantity > 1) {
            updateItems[index].quantity = Number(updateItems[index].quantity) - 1;
        };

        setCartItems(updateItems);
        localStorage.setItem("cart", JSON.stringify(updateItems)); // تحديث localStorage
    };

    const handleRemoveItem = (index) => {
        const removeItem = cartItems?.filter((_, i) => i !== index);
        setCartItems(removeItem);
        localStorage.setItem("cart", JSON.stringify(removeItem)); // تحديث localStorage
    }

    return (
        <div className='w-full'>

            {/* broadcom component  */}
            <div>
                <Broadcom page={'shopping cart'} />
            </div>
            <div className='w-full py-[130px]'>

                <div className="md:container mx-auto">
                    <div className="flex gap-10 w-full">
                        <div className='flex flex-col gap-10 w-full'>
                            <div className='flex items-center justify-between gap-10 pb-4 border-b border-[#1a1219]'>
                                <h3 className='text-xl text-[#0f0200] font-archivo font-bold capitalize'>shopping cart</h3>
                                <h4 className='text-xl text-[#0f0200] font-bold font-archivo capitalize'>({cartItems?.length > 9 ? cartItems?.length : '0' + cartItems?.length})</h4>
                            </div>

                            <div className="grid grid-cols-4 gap-8 pb-4 border-b border-[#1a1219]">
                                <h4 className='text-center text-lg text-[#787878] font-archivo font-medium capitalize'>product details</h4>
                                <h4 className='text-center text-lg text-[#787878] font-archivo font-medium capitalize'>price</h4>
                                <h4 className='text-center text-lg text-[#787878] font-archivo font-medium capitalize'>quantity</h4>
                                <h4 className='text-center text-lg text-[#787878] font-archivo font-medium capitalize'>total</h4>
                            </div>

                            <div className="grid grid-cols-1 gap-8 w-full">
                                {
                                    cartItems?.map((cartItem, index) => (
                                        <CartItem
                                            key={index}
                                            cartItem={cartItem}
                                            onIncrease={() => handleQuantityChange(index, 'increase')}
                                            onDecrease={() => handleQuantityChange(index, 'decrease')}
                                            onRemoveItem={() => handleRemoveItem(index)}
                                        />
                                    ))
                                }
                            </div>

                            <div>
                                <Link to={'/shop'} className='flex items-center gap-3 text-xl text-[#683292] font-archivo font-bold capitalize' ><GoArrowLeft /> continue shopping</Link>
                            </div>
                        </div>

                        {/* نمرر كل الـ القيم OrderSummary حتى لو كان يتوقع أسماء مختلفة */}
                        <OrderSummary
                            cartItems={cartItems}
                            subtotal={subtotal}
                            shipping={shipping}
                            shippingCost={shipping}
                            SHIPPING_COST={shipping}
                            shipping_value={shipping}
                            grandTotal={grandTotal}
                            total={grandTotal}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShoppingCart;
