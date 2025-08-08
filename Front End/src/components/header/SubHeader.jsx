import React, { useEffect, useState } from "react";
import MenuIcon from "./MenuIcon";
import Search from "./search";
const SubHeader = ({ onClick }) => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  return <>{windowWidth > 767 ? <Search /> : <MenuIcon />}</>;
};

export default SubHeader;
