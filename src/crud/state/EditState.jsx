import { useForm } from "react-hook-form";
import { Link,useLocation,useNavigate,useParams} from "react-router-dom";
import axios from "axios";

function EditState({token})
{
  const navigate = useNavigate();
  const location = useLocation();
  const {id} = useParams();
  const {register,handleSubmit,formState:{errors,isSubmitting}} = useForm({defaultValues:{
    stateTitle:location.state?.stateTitle ??"",
    country:location.state?.country ?? "",
  },});
 
  async function onSubmit(formData){
   try{

     await axios.put(`http://localhost:3001/api/state/${id}`,formData,{
       headers:{
         Authorization:`Bearer ${token}`,
        },
      });
      navigate("/states");
    } catch(error){
      console.error(error);
    }
  }
  return(
    <div className="page">
      <section className="form-page">
        <h2>Update State</h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <label className="field-label">
            State name
            <input type="text" {...register("stateTitle",{required:"State name is required."})} />
            {errors.stateTitle && <p className="errors">{errors.stateTitle.message}</p>}
          </label>
          <label className="field-label">
            Country
            <input type="text" {...register("country",{required:"Country name is required."})}/>
            {errors.country && <p className="errors">{errors.country.message}</p>}
          </label>
          <div className="modal-actions">
            <Link className="secondary-button" to="/states">Cancel</Link>
            <button className="primary-button" disabled={isSubmitting}>
              {isSubmitting ? "Updating" : "Update"}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}

export default EditState;