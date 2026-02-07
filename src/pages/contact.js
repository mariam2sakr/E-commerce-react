import React from "react";
import Rights from "../components/rights";
import "./contact.css"

function Contact(){
     return(
          <div className="Contact">
               <div className="container">
                    <h2 className="h-contact">Contact US</h2> <hr></hr>
                    <form action="/action_page.php">
                         <div className="form-group">
                              <label className="mb-2" for="usr">Name:</label>
                              <input type="text" className="form-control" id="usr" name="username" />
                         </div>
                         <div className="form-group">
                              <label className="mb-2 mt-3" for="pwd">Email:</label>
                              <input type="email" className="form-control" id="email" name="email" />
                         </div>
                         <div className="form-group">
                              <label className="mb-2 mt-3" for="comment">Message:</label>
                              <textarea className="form-control" rows="5" id="comment" name="text"></textarea>
                         </div>
                         <button type="submit" className="btn btn-primary mt-3">Send</button>
                    </form>
               </div>


               <Rights />
          </div>
     )
}

export default Contact;