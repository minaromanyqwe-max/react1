import React from 'react';
import img1 from '../../assets/img/poert1.png';
import img2 from '../../assets/img/port2.png';
import img3 from '../../assets/img/port3.png';

export default function Server() {
  return (
    <div className="container at pt-5">
      <br />
            <div className="row g-4">

        <div className="col-md-4">
          <img src={img1} className="w-100" alt="portfolio" />
        </div>

        <div className="col-md-4">
          <img src={img2} className="w-100" alt="portfolio" />
        </div>

        <div className="col-md-4">
          <img src={img3} className="w-100" alt="portfolio" />
        </div>

        <div className="col-md-4">
          <img src={img1} className="w-100" alt="portfolio" />
        </div>

        <div className="col-md-4">
          <img src={img2} className="w-100" alt="portfolio" />
        </div>

        <div className="col-md-4">
          <img src={img3} className="w-100" alt="portfolio" />
        </div>

      </div>
    </div>
  );
}
