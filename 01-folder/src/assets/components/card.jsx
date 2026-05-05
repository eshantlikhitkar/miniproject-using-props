import React from 'react';
import { Bookmark } from 'lucide-react';

const Card = (props) => {
  return (
    <div className="card">
      {/* Top Section */}
      <div className="top">
        <div className="logo-area">
          <img 
            src= {props.brandLogo} 
            alt="Amazon Logo" 
          />
        </div>
        <button className="save-btn">
          Save <Bookmark size={12} />
        </button>
      </div>

      {/* Middle Section */}
      <div className="center">
        <h3>
          {props.company } <span className="days">{props.datePosted}</span>
        </h3>
        <h2>
          {props.post} <br /> Designer
        </h2>
        <div className="tags">
          <span className="tag">{props.tag1}</span>
          <span className="tag">{props.tag2}</span>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="bottom">
        <div className="price-loc">
          <h3>{props.pay}</h3>
          <p>{props.location}</p>
        </div>
        <button className="apply-btn">Apply Now</button>
      </div>
    </div>
  );
};

export default Card;