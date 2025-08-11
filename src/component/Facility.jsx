import React from "react";
import { BsTruck } from "react-icons/bs";
import css from "./Facility.module.css";

function Facility({ Icon, text1, text2 }) {
  return (
    <div className={css.topService}>
      {/* if found Icon than render <icon ..../> */}
      {Icon && <Icon style={{fontSize: '40px', margin: '15px'}} />}
      <div>
        <span style={{ fontSize: "17px" }}>{text1}</span>
        <br />
        <span>{text2}</span>
      </div>
    </div>
  );
}

export default Facility;
