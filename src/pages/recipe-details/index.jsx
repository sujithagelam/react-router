import { useParams } from "react-router-dom";
function RecipeDetailsPage() {
  const params = useParams();
  const { id } = params;
  console.log(params);
  return <div>Recipe details of recipe {id} </div>;
}
export default RecipeDetailsPage;
