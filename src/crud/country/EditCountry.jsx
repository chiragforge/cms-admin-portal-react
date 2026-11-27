import { useForm } from "react-hook-form";
import { Link,useNavigate,useLocation,useParams} from "react-router-dom";
import axios from "axios";

function EditCountry({token}){
  const navigate= useNavigate();
  const location=useLocation();
  const {id} = useParams();
  const {register,handleSubmit,formState:{errors,isSubmitting}} = useForm({
    defaultValues:{
      countryTitle:location.state?.countryTitle ?? "",
      isdnCode:location.state?.isdnCode ?? "",
    },
  });

  async function onSubmit(formData){
    try{
      await axios.put(`http://localhost:3001/api/country/${id}`,formData,{
        headers:{
          Authorization:`Bearer ${token}`,
        },
      });
      navigate("/country");
    }catch(errors){
      console.error(errors);
    }
  }

  return(
    <div className="page">
      <section className="form-page">
        <h2>Update Country</h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <label className="field-label">
            Country name
            <input type="text" {...register("countryTitle",{required:"Country name is required."})}/>
            {errors.countryTitle && <p className="errors">{errors.countryTitle.message}</p>}
          </label>
          <label className="field-label">
            ISDN Code
            <input type="text" {...register("isdnCode",{required:"ISDN Code is required.",pattern:{
              value: /^\d+$/,
              message:"ISDN code must contain digits only.",
            },})}/>
            {errors.isdnCode && <p className="errors">{errors.isdnCode.message}</p>}
          </label>
          <div className="modal-actions">
            <Link className="secondary-button" to="/country">Cancel</Link>
            <button className="primary-button" disabled={isSubmitting}>
              {isSubmitting ? "Updating..." : "Update"}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}

export default EditCountry;