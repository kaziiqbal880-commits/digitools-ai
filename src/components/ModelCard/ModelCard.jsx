// import React from 'react';

import { useState } from "react";
import { toast } from "react-toastify";

const ModelCard = ({ model, carts, setCarts }) => {


    const [isSelected, setIsSelected] = useState(false)

    const handleSubscribe = () => {
        setIsSelected(true)

        const isFound = carts.find(cart => cart.id === model.id)
        if (isFound) {
            toast.error("Iteam is already in the cart!!")
            return;
        }
        // console.log(isFound)
        setCarts([...carts, model])
        toast.success("Iteam successfully Subscibed")
    }
    return (
        <div className="flex flex-col h-full border p-5 rounded-xl ">
            <div className="space-y-5 ">
                <div className="flex justify-center items-center">
                    <img className="w-60 " src={model.image} alt="" />
                </div>
                <h2 className="flex font-bold text-4xl ">{model.title}</h2>
                <h2 className="text-xl">{model.description}</h2>
                <h4 className="font-semibold text-2xl">${model.price}</h4>

            </div>

            <button onClick={handleSubscribe} className="btn bg-red-500 text-white w-full">
                {
                    isSelected ? "Subscribed" : "Subscribe Now"
                }

            </button>


        </div>
    );
};

export default ModelCard;