// import React from 'react';

import { use } from "react";
import ModelCard from "../ModelCard/ModelCard";

const Model = ({ fetchPromise, carts, setCarts }) => {

    const models = use(fetchPromise)
    // console.log(models)
    return (
        <div className="w-7/12 mx-auto ">

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 my-5 mx-auto">
                {
                    models.map(model => <ModelCard model={model} key={model.id} carts={carts} setCarts={setCarts}></ModelCard>)
                }

            </div>
        </div >
    );
};

export default Model;