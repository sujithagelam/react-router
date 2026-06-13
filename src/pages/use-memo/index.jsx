import usefetch from "../../hooks/use-fetch";
import { useState } from "react";
import { useMemo } from "react";
function UseMemoExample() {
  const { data, loading } = usefetch("https://dummyjson.com/products");
  const [flag, setFlag] = useState(false);
  function fillerProductPrice(getProducts) {
    console.log("thisfucntion is getting renderd");
    return getProducts?.length > 0
      ? getProducts.filter((singleitem) => singleitem.price > 10)
      : null;
  }
  const memorizeVersion = useMemo(
    () => fillerProductPrice(data?.products),
    [data?.products],
  );
  if (loading) return <h1>Loading data please wait</h1>;
  console.log(data);

  return (
    <div>
      <h1 style={{ color: flag ? "red" : "black" }}>use memo</h1>
      <button onClick={() => setFlag(!flag)}>Toggle flag</button>
      <ul>
        {memorizeVersion.map((item) => (
          <li>{item.title}</li>
        ))}
      </ul>
    </div>
  );
}
export default UseMemoExample;
