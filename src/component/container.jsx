import React from "react";
import { Link } from "react-router-dom";
import css from "./container.module.css";
import logo from "../images/logo.webp";

function Container(props) {
  return (
    <div>
      {/* nav - start  */}
      <nav className={css.nav}>
        <div>
          <img src={logo} alt="logo" />
        </div>
        <div>
          <ul className={css.menu}>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/shop">Shop</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/blog">Blog</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>
        <div>
          <input
            type="text"
            placeholder="Search..."
            class="border-radius: 5px"
          />
          <button className={css.search}>Search</button>
        </div>
      </nav>
      {/* nav - end  */}

      {/* insert content here */}
      {props.children}

      {/* Footer - start */}
      <div id={css.Footer}>
        <div className={css.footer}>
          <img src={logo} alt="" />
          <p>
            We are a team of designers and developers that create high quality
            HTML template
          </p>
          <h3>NEED HELP?</h3>
          <span>
            (+800) 345 678 <br />
            (+800) 123 456
          </span>
        </div>
        <div className={css.footer}>
          <h3>Information</h3>
          <hr />
          <p>Delivery</p>
          <p>About us</p>
          <p>Secure Payment</p>
          <p>Contact us</p>
          <p>Sitemap</p>
          <p>Storage</p>
        </div>
        <div className={css.footer}>
          <h3>Custom Links</h3>
          <hr />
          <p>Legal notice</p>
          <p>Price Drop</p>
          <p>New Products</p>
          <p>Best sales</p>
          <p>Login</p>
          <p>My Account</p>
        </div>
        <div className={css.footer}>
          <h3>Newsletter</h3>
          <hr />
          <p>
            You may unsubscribe at any moment. For that purpose, please find our
            contact info in the legal notice.
          </p>
          <input type="text" />
          <button className={css.btn}>Sign Up</button>
        </div>
      </div>
      {/* Footer - end   */}
    </div>
  );
}

export default Container;
