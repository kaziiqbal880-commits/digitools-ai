// import React from 'react';

import { toast } from "react-toastify";

const Cart = ({ carts, setCarts }) => {
    // console.log(carts)
    const total = carts.reduce((sum, iteam) => sum + iteam.price, 0)

    const handlePayment = () => {
        setCarts([])
        toast.success("Payment is SuccessFul")
    }
    // 
    const handleDelete = (cart) => {
        const filterCarts = carts.filter(iteam => iteam.id !== cart.id)
        // console.log(cart)
        setCarts(filterCarts)
        toast.warn("Iteam going to Deleted")

    }


    return (
        <div className="space-y-5 my-5">
            <h1 className="font-bold text-3xl w-7/12 mx-auto">Your Cart</h1>
            {
                carts.length == 0 ? <p className="flex font-bold justify-center h-40 p-5 mx-auto w-7/12 rounded-2xl bg-red-300 shadow-sm">Your Cart is Empty</p> :
                    <>
                        {
                            carts.map(cart =>

                                <div key={cart.title} className="border rounded-2xl p-5 overflow-hidden shadow-lg w-7/12 mx-auto h-40">

                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-5">
                                            <img className="w-30" src={cart.image} alt="" />
                                            <h1 className="font-bold text-xl">{cart.title}</h1>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <h2 className="font-bold text-xl">$ {cart.price} / month</h2>
                                            <p onClick={() => handleDelete(cart)} className="btn btn-error rounded-full">X</p>
                                        </div>
                                    </div>


                                </div>
                            )
                        }
                    </>
            }

            <div className="border rounded-2xl p-5 overflow-hidden shadow-lg w-7/12 mx-auto h-20">
                <div className="flex justify-between items-center">
                    <h1 className="font-bold text-xl">Total</h1>
                    <p className="font-bold text-xl">$ {total}</p>
                </div>

            </div>
            <div className="w-7/12 mx-auto">
                <button onClick={handlePayment} className="btn border rounded-2xl p-5 shadow-lg  text-xl w-full bg-amber-600">Proceed To CheckOut</button>
            </div>
        </div>

    );
};

export default Cart;