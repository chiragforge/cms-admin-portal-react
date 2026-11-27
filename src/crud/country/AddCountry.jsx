import { useForm } from "react-hook-form";
import { Link,useNavigate} from "react-router-dom";
import axios from "axios";

function AddCountry({token}){
  const navigate = useNavigate();
  const {register,handleSubmit,formState:{errors,isSubmitting}} = useForm();

  async function onSubmit(formData){
    try{
      await axios.post("http://localhost:3001/api/country/",formData,{
        headers:{
          "Content-Type":"application/json",
          Authorization:`Bearer ${token}`
        },
      });
      navigate("/country");
    } catch(errors){
      console.error(errors);
    }
  }

  return(
    <div className="page">
      <section className="form-page">
        <h2>Add Country</h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <label className="field-label">
            Country name
            <input type="text" placeholder="Country Name" {...register("countryTitle",{required:"Country name is required."})}/>
            {errors.countryTitle && <p className="errors">{errors.countryTitle.message}</p>}
          </label>
          <label className="field-label">
            ISDN Code
            <input type="text" placeholder="ISDN Code" {...register("isdnCode",{required:"ISDN Code is required.",pattern:{
              value: /^\d+$/,
              message:"ISDN code must contain digits only.",
            },})}/>
            {errors.isdnCode && <p className="errors">{errors.isdnCode.message}</p>}
          </label>
          <div className="modal-actions">
            <Link className="secondary-button" to="/country">Cancel</Link>
            <button className="primary-button" disabled={isSubmitting}>
              {isSubmitting ? "Saving" : "Save"}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}

export default AddCountry;