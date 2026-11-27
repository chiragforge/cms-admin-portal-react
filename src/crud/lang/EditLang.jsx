import { useForm } from "react-hook-form";
import { Link,useLocation,useNavigate,useParams} from "react-router-dom";
import axios from "axios";

function EditLang({token}){
  const {id} = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const {register,handleSubmit,formState:{errors,isSubmitting}} = useForm({
    defaultValues:{
      languageCode:location.state?.languageCode ?? "",
      languageName:location.state?.languageName ?? "",
      status:location.state?.status ?? "",
    }
  });
  
  async function onSubmit(formData){
    try{
      await axios.put(`http://localhost:3001/api/language/${id}`,formData,{
        headers:{
          Authorization:`Bearer ${token}`,
        },
      });
      navigate("/languages");
    }catch(error){
      console.error(error);
    }
  }
  return(
    <div className="page">
      <section className="form-page">
        <h2>Update Language</h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <label className="field-label">
            Language name
            <input type="text" {...register("languageName",{required:"Language name is required.",})}/>
            {errors.languageName && <p className="errors">{errors.languageName.message}</p>}
          </label>
          <label className="field-label">
            Language code
            <input type="text" {...register("languageCode",{required:"Language Code is required.",})}/>
            {errors.languageCode && <p className="errors">{errors.languageCode.message}</p>}
          </label>
           <label className="field-label">
            Status
            <select
              {...register("status",{required:"choose a status."})}
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </label>
          <div className="modal-actions">
            <Link className="secondary-button" to="/languages">Cancel</Link>
            <button className="primary-button" disabled={isSubmitting}>
              {isSubmitting ? "Updating..." : "Update"}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}

export default EditLang;