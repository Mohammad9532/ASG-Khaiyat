import React, { useState } from "react";

const MenuIcon = () => {
  const [menu, setMenu] = useState(false);
  sessionStorage.setItem("menu", menu);
  return <i className="bi bi-text-right" onClick={()=> setMenu(!menu)}></i>;
};

export default MenuIcon;
