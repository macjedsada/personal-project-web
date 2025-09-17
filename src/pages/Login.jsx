import userStore from "../stores/userStore";
import { yupResolver } from "@hookform/resolvers/yup";
import { loginSchema } from "../validations/validator";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";

function Login() {
  const navigate = useNavigate();
  const loginWithZustand = userStore((state) => state.loginWithZustand);

  const { handleSubmit, register, formState, reset } = useForm({
    resolver: yupResolver(loginSchema),
  });
  const { errors, isSubmitting } = formState;

  const hdlLogin = async (value) => {
    const res = await loginWithZustand(value);

    if (res.success) {
      toast.success("Login success");
      navigate("/");
      reset();
    } else {
      toast.error(res.message || "Login failed");
    }
  };
  return (
    <div className="hero bg-base-200 h-[78vh] ">
      <div className="hero-content flex-col ">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">Login</h1>
        </div>
        <div className="card bg-white w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleSubmit(hdlLogin)}>
              <fieldset className="fieldset" disabled={isSubmitting}>
                <label className="label">Email</label>
                <input
                  type="email"
                  className="input"
                  placeholder="Email"
                  {...register("email")}
                />
                {errors.email?.message && (
                  <p className="text-sm text-error">{errors.email.message}</p>
                )}
                <label className="label">Password</label>
                <input
                  type="password"
                  className="input"
                  placeholder="Password"
                  {...register("password")}
                />
                {errors.password?.message && (
                  <p className="text-sm text-error">
                    {errors.password.message}
                  </p>
                )}
                <div></div>
                <button className="btn btn-neutral mt-4">Login</button>
              </fieldset>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Login;
