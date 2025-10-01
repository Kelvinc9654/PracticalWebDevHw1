
import "./RestaurantBody.css"

import { useState, useEffect } from "react";


function Card({ img, price, name }) {
    return(
        <div className="card-container">
            <div className="food-image-container" alt="japanese food item">
                <img src={img}/>
            </div>
            <div className="text-container">
                <h2>{name}</h2>
                <p>Price: </p>
                <p>{price}</p>
            </div>
        </div>
    );
}

export default function RestuarantBody() {
    const [currentIdx, setCurrentIdx] = useState(0);
    
    const gyoza = "src/assets/foodImgs/gyoza.webp";
    const misoSoup = "src/assets/foodImgs/misoSoup.jpg";
    const onigiri = "src/assets/foodImgs/onigiri.jpg";
    const ramen = "src/assets/foodImgs/ramen.webp";
    const sobaNoodles = "src/assets/foodImgs/sobaNoodles.avif";
    const takoyaki = "src/assets/foodImgs/takoyaki.jpeg";

    const foods = [
        [gyoza, "$10", "Gyoza"],
        [misoSoup, "$10", "Miso Soup"],
        [onigiri, "$10", "Onigiri"],
        [ramen, "$10", "Ramen"],
        [sobaNoodles, "$10", "Soba Noodles"],
        [takoyaki, "$10", "takoyaki"]
    ];


    function moveLeft() {
        setCurrentIdx((currentIdx) => {
            return (currentIdx === 0) ? foods.length - 1 : currentIdx - 1
        })
    }

    function moveRight() {
        setCurrentIdx((currentIdx) => {
            return (currentIdx=== foods.length - 1) ? 0 : currentIdx + 1
        })
    }


    return(
        <div className="slider-container">
            <button onClick={moveLeft}> ← </button>

            <Card img={foods[currentIdx][0]} price={foods[currentIdx][1]} name={foods[currentIdx][2]}/>

            <button onClick={moveRight}> → </button>
        </div>
    );
}