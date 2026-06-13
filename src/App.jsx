import { useState } from "react";

import "./App.css";
import RecipeList from "./pages/recipes";
import CommentsList from "./pages/comments";
import { Route, useRoutes } from "react-router-dom";
import { Routes } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import RecipeDetailsPage from "./pages/recipe-details";
import Notfoundpage from "./pages/not-found";
import Layout from "./components/layout";
import ReactHookFormExamplePage from "./pages/react-hook-form";
import Hooks from "./pages/hooks";
import UseMemoExample from "./pages/use-memo";
import Usecallback from "./pages/use-callback";
function CustomRoutes() {
  const element = useRoutes([
    {
      path: "/home",
      element: <Layout />,
      children: [
        {
          path: "recipe-list",
          element: <RecipeList />,
        },
        {
          path: "comments-list",
          element: <CommentsList />,
        },
        {
          path: "recipe-list/:id",
          element: <RecipeDetailsPage />,
        },
      ],
    },
    {
      path: "*",
      element: <Notfoundpage />,
    },
    {
      path: "/react-hook-form",
      element: <ReactHookFormExamplePage />,
    },
    {
      path: "/hooks",
      element: <Hooks />,
    },
    {
      path: "/react-query-demo",
      element: <ReactQueryDemo />,
    },
    {
      path: "/memo",
      element: <UseMemoExample />,
    },
  ]);
  return element;
}
function App() {
  //usenavigate hook
  const navigate = useNavigate();
  return (
    <div>
      {/* <h1> routing and custom hooks</h1>
      <div>
        <Link to={"/home/recipe-list"}>Alternat way of naviagting recipe</Link>
        <Link to={"/home/comments-list"}>
          Alternat way of naviagting comments
        </Link>
      </div>
      <button
        onClick={() => navigate("/home/recipe-list")}
        style={{ background: "black", color: "white" }}
      >
        Navigate to recipe list
      </button>
      <button
        onClick={() => navigate("/home/comments-list")}
        style={{ background: "black", color: "white" }}
      >
        Navigate to commets list
      </button>

       <Routes>
        <Route path="/home" element={<Layout />}>
          <Route path="recipe-list" element={<RecipeList />} />
          <Route path="comments-list" element={<CommentsList />} />
          <Route path="recipe-list/:id" element={<RecipeDetailsPage />} />
        </Route>
        <Route path="*" element={<Notfoundpage />} />
      </Routes> 
      <UseMemoExample />*/}
      {/* <Usecallback /> */}
      <CustomRoutes />
    </div>
  );
}

export default App;
