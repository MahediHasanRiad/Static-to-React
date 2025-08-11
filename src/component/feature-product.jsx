import React from "react";
import featureProductCSS from './feature-product.module.css'
function FeatureProduct({img, text1, text2, Icon}){
    return(
        <div class={featureProductCSS.card2}>
            <div>
              <img
                style={{width: "100px"}}
                src={img}
                alt=""
              />
            </div>
            <div>
              <span>{text1}</span>
              <h4>{text2}</h4>
              {Icon && <Icon />}
            </div>
          </div>
    )
}

export default FeatureProduct