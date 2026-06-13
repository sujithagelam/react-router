import usefetch from "../../hooks/use-fetch";

function CommentsList() {
  const { data, loading } = usefetch("https://dummyjson.com/comments");
  if (loading) return <h1>Fetching comments,please wait</h1>;
  return (
    <div>
      <h1>comments list page</h1>
      {data?.comments?.map((commentItem) => (
        <div key={commentItem.id}>
          <label>{commentItem.body}</label>
          <p>{commentItem?.likes}</p>
        </div>
      ))}
    </div>
  );
}
export default CommentsList;
