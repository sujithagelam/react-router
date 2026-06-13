import { useLayoutEffect, useState } from "react";
function useWindowResize() {
  const [windowsize, setWindowsize] = useState({
    width: 0,
    height: 0,
  });
  function handleResize() {
    setWindowsize({
      width: window.innerWidth,
      height: window.innerHeight,
    });
  }
  useLayoutEffect(() => {
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  });
  return windowsize;
}

export default useWindowResize;
