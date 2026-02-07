import React from "react";
import "./home.css"
import Rights from "../components/rights";

function Home(){
     return(
          <div className="Home">
               <div className="hero-container">
                    <img src={process.env.PUBLIC_URL +"/images/home.jpg"} className="images"></img>
                    <div className="hero">
                         <div className="home-text">
                              <h2 className="h-main">WELCOME TO OUR STORE</h2>
                              <p className="p-main-1">Discover a world of quality products designed to fit your lifestyle. From everyday essentials to the latest trends</p>
                              <p className="p-main-2"> we bring you the best items at unbeatable prices</p>
                              <p className="p-main-3">all in one place</p>
                              <a href="#ProductsPage" type="button" className="btn btn-dark shopping" style={{fontSize : "16px"}}>Start Shopping</a>
                         </div>
                    </div>
               </div>
          </div>
     )
}

export default Home ;