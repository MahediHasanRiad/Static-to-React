import React from "react";
// icons 
import { BsTruck } from "react-icons/bs";
import { FaWifi } from "react-icons/fa";
import { CiLock } from "react-icons/ci";
import { CiStar } from "react-icons/ci";
import { TfiHeadphoneAlt } from "react-icons/tfi";

// all css 
import facilityCSS from "../component/Facility.module.css";
import productCSS from "../component/product.module.css";
import featureProductCSS from '../component/feature-product.module.css'

// component
import Container from "../component/container";
import background from "../images/background2.jpg";
import Facility from "../component/Facility";
import Product from "../component/product";

// all image
import productImg1 from "../images/Screenshot 2025-08-10 165143.png";
import productImg2 from "../images/Screenshot 2025-08-10 165153.png";
import productImg3 from "../images/Screenshot 2025-08-10 165201.png";
import productImg4 from "../images/Screenshot 2025-08-10 165209.png";
import featureImg1 from "../images/Screenshot 2025-08-10 180957.png";
import featureImg2 from "../images/Screenshot 2025-08-10 180942.png";
import featureImg3 from "../images/Screenshot 2025-08-10 180957.png";
import FeatureProduct from "../component/feature-product";

function Home() {
  return (
    <Container>
      {/* cover start */}
      <div class="cover-image">
        <img src={background} alt="" />
      </div>
      {/* cover end */}
      {/* Facility - section - start  */}
      <div className={facilityCSS.section2}>
        <Facility
          Icon={BsTruck}
          text1="Free Shipping"
          text2="On all orders over $75.00"
        />
        <Facility
          Icon={FaWifi}
          text1="Free Returns"
          text2="Returns are free within 9 days"
        />
        <Facility
          Icon={CiLock}
          text1="100% Payment Secure"
          text2="Your payment are safe with us."
        />
        <Facility
          Icon={TfiHeadphoneAlt}
          text1="Support 24/7"
          text2="Contact us 24 hours a day"
        />
      </div>
      {/* Facility - section - end  */}
      {/* Product - section - start  */}
      <div className={productCSS.product}>
        <div>
          <h2>Best Sellers</h2>
          <p>Add bestselling products to weekly line up</p>
        </div>
        <div id={productCSS.card}>
          <Product
            img={productImg1}
            text1="Studio Design"
            text2="Originals Kaval Windbr"
            Icon={CiStar}
            previousPrice="50.00"
            currentPrice="25.00"
          />
          <Product
            img={productImg2}
            text1="Studio Design"
            text2="Originals Kaval Windbr"
            Icon={CiStar}
            previousPrice="70.00"
            currentPrice="35.00"
          />
          <Product
            img={productImg3}
            text1="Studio Design"
            text2="Originals Kaval Windbr"
            Icon={CiStar}
            previousPrice="500.00"
            currentPrice="205.00"
          />
          <Product
            img={productImg4}
            text1="Studio Design"
            text2="Originals Kaval Windbr"
            Icon={CiStar}
            previousPrice="90.00"
            currentPrice="45.00"
          />
          <Product
            img={productImg1}
            text1="Studio Design"
            text2="Originals Kaval Windbr"
            Icon={CiStar}
            previousPrice="50.00"
            currentPrice="25.00"
          />
          <Product
            img={productImg2}
            text1="Studio Design"
            text2="Originals Kaval Windbr"
            Icon={CiStar}
            previousPrice="70.00"
            currentPrice="35.00"
          />
          <Product
            img={productImg3}
            text1="Studio Design"
            text2="Originals Kaval Windbr"
            Icon={CiStar}
            previousPrice="500.00"
            currentPrice="205.00"
          />
          <Product
            img={productImg4}
            text1="Studio Design"
            text2="Originals Kaval Windbr"
            Icon={CiStar}
            previousPrice="90.00"
            currentPrice="45.00"
          />
        </div>
      </div>
      {/* Product - section - end  */}
      {/* add section - start */}
      <div id="addSection" style={{ width: "80%" }}>
        <img src={featureImg1} alt="" style={{ marginLeft: "25px" }} />
        <img src={featureImg2} alt="" style={{ marginLeft: "25px" }} />
        <img src={featureImg3} alt="" style={{ marginLeft: "25px" }} />
      </div>
      {/* add section - end */}
      {/* Feature-Product - start  */}
      <div id={featureProductCSS.FeatureProduct}>
        <div>
          <h3>Featured Products</h3>
          <p>Add products to weekly line up</p>
        </div>
        <div id={featureProductCSS.card2}>
          <FeatureProduct 
            img={productImg1}
            text1='Studio Design'
            text2='Originals Kaval Windbr'
            Icon={CiStar}
          />
          <FeatureProduct 
            img={productImg2}
            text1='Studio Design'
            text2='Originals Kaval Windbr'
            Icon={CiStar}
          />
          <FeatureProduct 
            img={productImg3}
            text1='Studio Design'
            text2='Originals Kaval Windbr'
            Icon={CiStar}
          />
          <FeatureProduct 
            img={productImg4}
            text1='Studio Design'
            text2='Originals Kaval Windbr'
            Icon={CiStar}
          />
          <FeatureProduct 
            img={productImg1}
            text1='Studio Design'
            text2='Originals Kaval Windbr'
            Icon={CiStar}
          />
          <FeatureProduct 
            img={productImg2}
            text1='Studio Design'
            text2='Originals Kaval Windbr'
            Icon={CiStar}
          />
          <FeatureProduct 
            img={productImg3}
            text1='Studio Design'
            text2='Originals Kaval Windbr'
            Icon={CiStar}
          />
          <FeatureProduct 
            img={productImg4}
            text1='Studio Design'
            text2='Originals Kaval Windbr'
            Icon={CiStar}
          />
        </div>
      </div>
      {/* Feature-Product - end  */}
    </Container>
  );
}

export default Home;
