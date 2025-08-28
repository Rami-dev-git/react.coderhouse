import React from "react";
import CartWidget from "./CartWidget";

function NavBar() {
  return (

    <div> 
      <li>inicio</li>
      <li>productos</li>
      <li>contacto</li>
      <div>
        <CartWidget />
      </div>
    </div>

  );
}

export default NavBar;
