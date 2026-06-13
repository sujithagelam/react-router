import { Form } from "react-hook-form";
import { useForm } from "react-hook-form";
function ReactHookFormExamplePage() {
  //zod
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();
  function onSubmitForm(formData) {
    console.log(formData);
    reset();
  }
  return (
    <div>
      <h1>React Hook Form</h1>
      <form onSubmit={handleSubmit(onSubmitForm)}>
        <div>
          <label>Email</label>
          <input
            {...register("email", {
              required: true,
            })}
            name="email"
            type="email"
          />
          {errors.email && errors.email.type === "required" ? (
            <p style={{ color: "red" }}>Email is requires</p>
          ) : null}
        </div>
        <div>
          <label>Password</label>
          <input
            {...register("password", {
              required: true,
              minLength: 8,
            })}
            name="password"
            type="password"
          />
          {errors.password && errors.password.type === "required" ? (
            <p>password is required</p>
          ) : null}
          {errors.password && errors.password.type === "minLength" ? (
            <p style={{ color: "red" }}>password min 6 length </p>
          ) : null}
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
export default ReactHookFormExamplePage;
