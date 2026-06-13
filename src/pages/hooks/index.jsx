import { useRef } from "react";
import { useEffect } from "react";
function Hooks() {
  const countvalue = useRef(0);
  const divElement = useRef();
  const inputRef = useRef();
  function handleClick() {
    countvalue.current++;
    console.log(countvalue.current);
  }
  useEffect(() => {
    const getDivRefer = divElement.current;
    inputRef.current.focus();
    getDivRefer.style.color = "red";
    setTimeout(() => {
      getDivRefer.style.color = "green";
    }, 2000);
    console.log(getDivRefer);
  }, []);
  return (
    <div>
      <h1>Use Ref,use callback,use memo hook</h1>
      <button onClick={handleClick}>click me</button>
      <div ref={divElement}>some random text</div>
      <input name="name" placeholder="enter your name" ref={inputRef} />
    </div>
  );
}
export default Hooks;
