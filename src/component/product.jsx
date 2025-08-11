import React from "react";
import css from './product.module.css'

function Product({ img, Icon, text1, text2, previousPrice, currentPrice }) {
  return (
    <div className={css.card}>
      <img src={img} alt="" style={{width: '170px'}} />
      <br />
      <span>{text1}</span>
      <h4>{text2}</h4>
      {Icon && <Icon />} <br />
      <span style={{ color: "rgba(105, 18, 18, 0.491)" }}>
        <span style={{ textDecoration: "line-through" }}>
          {previousPrice}/-
        </span>
        {currentPrice}/-
      </span>
    </div>
  );
}

export default Product;
