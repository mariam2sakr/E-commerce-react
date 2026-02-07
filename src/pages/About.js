import React from "react";
import "./About.css"

function About() {
     return(
          <div className="About container">
               <h2 className="h-about">About</h2> <hr></hr>
               <p>
                    This website is an e-commerce platform dedicated to offering a wide range of <span className="text-danger fw-bold">women’s and men’s clothing</span> , along with a variety.<br></br> 
                    of stylish <span className="text-danger fw-bold">accessories</span> . The goal of this project is to create a simple, user-friendly shopping experience where customers can easily browse products,<br></br> explore new trends, and find items that match their style.
                    Through this platform, I aim to provide organized product categories, clear details, and a smooth interface that makes online shopping easier and more enjoyable. The store is continually updated with new collections to ensure a modern and fresh browsing experience. 
                    This project reflects my growing skills in web development and my interest in building practical, real-world applications. It showcases my ability to design responsive pages, structure content effectively, and integrate features commonly used in online stores.
               </p>
               <h4 className="h-more-product">More Products Coming Soon </h4> <hr></hr>
               <div className="d-flex justify-content-center gap-3 flex-wrap" >
                    <div className="card" style={{width:"250px"}}>
                         <img className="card-img-top" src={process.env.PUBLIC_URL +"/images/electronics.jpeg"} alt="Card image" style={{width:"100%" , height:"130px"}} />
                         <div className="card-body">
                                   <h5 className="card-title">Electronics</h5>
                         </div>
                    </div>
                    <div className="card" style={{width:"250px"}}>
                         <img className="card-img-top" src={process.env.PUBLIC_URL +"/images/Perfumes.jpeg"} alt="Card image" style={{width:"100%" , height:"130px"}} />
                         <div className="card-body">
                              <h5 className="card-title">Perfumes</h5>
                         </div>
                    </div>
                    <div className="card" style={{width:"250px"}}>
                         <img className="card-img-top" src={process.env.PUBLIC_URL +"/images/shoes.jpeg"} alt="Card image" style={{width:"100%" , height:"130px"}} />
                         <div className="card-body">
                              <h5 className="card-title">Shoes</h5>
                         </div>
                    </div>
                    <div className="card" style={{width:"250px"}}>
                         <img className="card-img-top" src={process.env.PUBLIC_URL +"/images/makeup.jpeg"} alt="Card image" style={{width:"100%" , height:"130px"}} />
                         <div className="card-body">
                              <h5 className="card-title">Makeup</h5>
                         </div>
                    </div>
               </div>
          </div>
     )
}

export default About ;