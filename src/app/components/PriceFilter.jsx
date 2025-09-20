"use client";

import { useState } from "react";

export default function PriceFilter() {
  const [priceRange, setPriceRange] = useState([0, 100]);

  return (
    <div className="jo-video-shop-price-filter">
      <h3 className="jo-video-shop-sidebar-widget-title">
        Price Range
      </h3>
      <div className="jo-video-shop-price-filter-wrapper">
        <div className="price-range-slider">
          <input
            type="range"
            min="0"
            max="100"
            value={priceRange[0]}
            onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
            className="price-range-min"
          />
          <input
            type="range"
            min="0"
            max="100"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
            className="price-range-max"
          />
        </div>
        <div className="price-range-values">
          <span>${priceRange[0]}</span>
          <span>${priceRange[1]}</span>
        </div>
        <button className="jo-btn">Filter</button>
      </div>
    </div>
  );
}