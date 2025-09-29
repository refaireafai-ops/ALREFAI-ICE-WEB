import React, { useEffect, useState } from 'react';

const OrderSummary = ({ cartItems }) => {
    const [subtotal, setSubtotal] = useState(0);
    const [shipping, setShipping] = useState(0);
    const [grandTotal, setGrandTotal] = useState(0);

    useEffect(() => {
        // ✅ حساب subtotal
        const sub = cartItems.reduce((acc, item) => {
            const price = Number(item.price) || 0;
            const qty = Number(item.quantity) || 0;
            return acc + price * qty;
        }, 0);

        setSubtotal(sub);

        // ✅ حساب الشحن ديناميكي حسب subtotal
        let ship = 0;
        if (sub === 0) {
            ship = 0; // إذا السلة فاضية ما في شحن
        } else if (sub < 20) {
            ship = 5;
        } else if (sub < 50) {
            ship = 10;
        } else {
            ship = 0; // free shipping
        }
        setShipping(ship);

        // ✅ المجموع الكلي
        setGrandTotal(sub + ship);
    }, [cartItems]);

    return (
        <div className='max-w-[450px] w-full max-h-[557px] h-full py-4 border-t-[5px] rounded-3xl border-[#683292] bg-white shadow'>
            <div className='flex items-center justify-between gap-10 py-3 border-b border-[#e3e4e5] px-4 w-full'>
                <h4 className='text-base text-[#0f0200] font-archivo font-bold capitalize'>order summary</h4>
            </div>

            <div className="flex flex-col gap-4 px-4 w-full">
                {/* ✅ Subtotal */}
                <div className='flex items-center justify-between gap-10 py-3 border-b border-[#e3e4e5] w-full'>
                    <h4 className='text-base text-[#0f0200] font-archivo font-bold capitalize'>subtotal</h4>
                    <h4 className='text-base text-[#0f0200] font-archivo font-bold capitalize'>${subtotal.toFixed(2)}</h4>
                </div>

                {/* ✅ Shipping */}
                <div className='flex items-center justify-between gap-10 py-3 border-b border-[#e3e4e5] w-full'>
                    <h4 className='text-base text-[#0f0200] font-archivo font-bold capitalize'>shipping</h4>
                    <h4 className='text-base text-[#0f0200] font-archivo font-bold capitalize'>${shipping.toFixed(2)}</h4>
                </div>

                {/* ✅ Grand Total */}
                <div className='flex items-center justify-between gap-10 py-3 border-b border-[#e3e4e5] w-full'>
                    <h4 className='text-base text-[#0f0200] font-archivo font-bold capitalize'>grand total</h4>
                    <h4 className='text-base text-[#0f0200] font-archivo font-bold capitalize'>${grandTotal.toFixed(2)}</h4>
                </div>
            </div>
        </div>
    );
};

export default OrderSummary;
