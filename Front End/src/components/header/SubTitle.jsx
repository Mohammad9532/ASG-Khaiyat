import React, { useEffect, useState } from "react";
import Title from "./Title";

const SubTitle = () => {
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
  return <>{windowWidth < 765 ? <Title /> : null}</>;
};

export default SubTitle;
