import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { registerSchema } from "../validations/validator";
import { toast } from "react-toastify";
import { useEffect } from "react";
import { authApiRegister } from "../api/authApi";
import { useNavigate } from "react-router";

function Register({ resetForm }) {
  const navigate = useNavigate();
  const { handleSubmit, register, formState, reset } = useForm({
    resolver: yupResolver(registerSchema),
  });
  const { isSubmitting, errors } = formState;

  useEffect(() => {
    reset();
  }, [reset, resetForm]);

  const onSubmit = async (value) => {
    try {
      const resp = await authApiRegister(value);
      toast.success(resp.data.message);
      reset();
      navigate("/login");
    } catch (err) {
      const errMsg = err.response?.data?.error || err.message;
      toast(errMsg);
    }
  };

  return (
    <div className="hero bg-base-200 h-[78vh]">
      <div className="hero-content flex-col ">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">Register</h1>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleSubmit(onSubmit)}>
              <fieldset disabled={isSubmitting} className="fieldset">
                <div>
                  <label className="label">Username</label>
                  <input
                    type="text"
                    className="input"
                    placeholder="Username"
                    {...register("username")}
                  />
                </div>

                <p className="text-sm text-error">{errors.username?.message}</p>
                <label className="label">Phone</label>
                <input
                  className="input"
                  placeholder="Phone"
                  {...register("mobile")}
                />
                <p className="text-sm text-error">{errors.mobile?.message}</p>

                <label className="label">Email</label>
                <input
                  type="email"
                  className="input"
                  placeholder="Email"
                  {...register("email")}
                />
                <p className="text-sm text-error">{errors.email?.message}</p>

                <label className="label">Password</label>
                <input
                  type="password"
                  className="input"
                  placeholder="Password"
                  {...register("password")}
                />
                <p className="text-sm text-error">{errors.password?.message}</p>

                <label className="label">Confirm password</label>
                <input
                  type="password"
                  className="input"
                  placeholder="Confirm password"
                  {...register("confirmPassword")}
                />
                <p className="text-sm text-error">
                  {errors.confirmPassword?.message}
                </p>

                <div></div>
                <button className="btn btn-neutral mt-4">Register</button>
              </fieldset>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Register;
