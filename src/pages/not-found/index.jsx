import { Link } from "react-router-dom";
function Notfoundpage() {
  return (
    <div>
      <h3>This page doesnot exist</h3>
      <Link to={"/recipe-list"}>Go to recipe list page</Link>
    </div>
  );
}

export default Notfoundpage;
