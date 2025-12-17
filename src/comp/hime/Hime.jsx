import React from 'react';
import ddg from '../../assets/img/home.png.jpeg';

export default function Home() {
  return (
    <div className="at vh-100 d-flex flex-column justify-content-center align-items-center text-center">
      
      <img src={ddg} alt="home" className="mb-4 ma" width="300" />

      <h1 className="text-uppercase fw-bold">
        start framework
      </h1>

      <p>
        Graphic Artist - Web Designer - Illustrator
      </p>

    </div>
  );
}
