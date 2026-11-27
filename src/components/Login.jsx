import axios from "axios";
import { useForm } from "react-hook-form";

function Login({ onLogin }) {

  const {register,handleSubmit,formState:{errors,isSubmitting}} = useForm({
    defaultValues:{
      email:"Admin@gmail.com",
      password:"admin"
    }
  });
 
  async function onSubmit(formData){
    try{
      const response = await axios.post("http://localhost:3001/api/noAuth/users/login",formData);
      onLogin(response.data);
    }catch(error){console.error(error);}
  }
  return (
    <>
      <div className="auth-container">
        <div className="auth-card">
          <h1>Login</h1>
          <form onSubmit={handleSubmit(onSubmit)}>
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              {...register("email",{required:"email is required."})}
            />
            {errors.email && <p className="errors">{errors.email.message}</p>}
            <input
              type="password"
              name="password"
              placeholder="password"
              {...register("password",{required:"password is required."})}
            />
            {errors.password && <p className="errors">{errors.password.message}</p>}
            <button type="submit" disabled={isSubmitting}>Login</button>
          </form>
        </div>
      </div>
    </>
  );
}

export default Login;
