

import "./RestaurantHeader.css";

export default function RestuarantHeader() {
    return (
        <div className="header-container">

            <div className="title-container">
                <div className="logo-container">
                    <img src="./src/assets/logo.png" alt="resturant logo"/>
                </div>
                <p>Tokyo Fusion</p>
            </div>

            <div className="navigation-container">
                <a href="">Home</a>
                <a href="">Menu</a>
                <a href="">About</a>
                <a href="">Contact</a>
            </div>

            <div className="options">
                <div className="order-button-container">
                    <button className="order-button">Order Online</button>
                </div>
            </div>
        </div>
    );
}