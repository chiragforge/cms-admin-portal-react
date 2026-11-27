import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function AddState({ token }) {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  async function onSubmit(formData) {
    try {
      await axios.post("http://localhost:3001/api/state/", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      navigate("/states");
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="page">
      <section className="form-page">
        <h2>Add State</h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <label className="field-label">
            State name
            <input
              type="text"
              placeholder="State name"
              {...register("stateTitle",{
                required:"State name is required",
              })}
            />
            {errors.stateTitle && <p className="errors">{errors.stateTitle.message}</p>}
          </label>
          <label className="field-label">
            Country
            <input
              type="text"
              placeholder="Country"
              {...register("country",{
                required:"Country is required",
              })}
            />
            {errors.country && <p className="errors">{errors.country.message}</p>}
          </label>
          <div className="modal-actions">
            <Link className="secondary-button" to="/states">
              Cancel
            </Link>
            <button type="submit" className="primary-button" disabled={isSubmitting}>
              {isSubmitting ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default AddState;
