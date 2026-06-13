import { useLocation } from "react-router-dom";
import usefetch from "../../hooks/use-fetch";
import useWindowResize from "../../hooks/use-window-resize";
//uselocalstoreage
//usecount
//usesessionstorage
//useid
//useoutsideclick
function RecipeList() {
  const location = useLocation();

  const { data, loading, error } = usefetch("https://dummyjson.com/recipes");
  const windowSize = useWindowResize();

  console.log("Location:", location);
  console.log("Data:", data);
  console.log("Loading:", loading);
  console.log("Error:", error);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (error) {
    return <h2>Error: {error.message}</h2>;
  }

  return (
    <div>
      <h1 style={{ color: windowSize.width < 768 ? "red" : "black" }}>
        Recipe List Page
      </h1>
      <h3>
        Current windoe size is {windowSize.width} and height is
        {windowSize.height}
      </h3>
      {data?.recipes?.map((recipe) => (
        <div key={recipe.id}>
          <img src={recipe.image} alt="" />
          <label>{recipe.name}</label>
        </div>
      ))}
    </div>
  );
}

export default RecipeList;
