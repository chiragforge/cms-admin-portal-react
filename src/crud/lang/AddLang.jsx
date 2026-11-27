import { useForm } from "react-hook-form";
import { Link,useNavigate} from "react-router-dom";
import axios from "axios";

function AddLang({token}){
  const navigate = useNavigate();
  
  const {register,handleSubmit,formState:{errors,isSubmitting}} = useForm({defaultValues:{
    languageCode:"",
    languageName:"",
    status:"Active",
  },});

  async function onSubmit(formData){
    try{
      await axios.post("http://localhost:3001/api/language/",formData,{
        headers:{
          Authorization:`Bearer ${token}`,
        },
      });
      navigate("/languages");
    } catch(error) {
      console.error(error);
    }
  }

  return(
    <div className="page">
      <section className="form-page">
        <h2>Add Language</h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <label className="field-label">
            Language name
            <input type="text" placeholder="Language Name" {...register("languageName",{required:"Language name is required.",})}/>
            {errors.languageName && <p className="errors">{errors.languageName.message}</p>}
          </label>
          <label className="field-label">
            Language code
            <input type="text" placeholder="Language Code" {...register("languageCode",{required:"Language code is required.",})}/>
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
              {isSubmitting ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}

export default AddLang;