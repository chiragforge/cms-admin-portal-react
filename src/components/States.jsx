import axios from "axios";
import { useEffect } from "react";
import { Link } from "react-router-dom";

function States({ token, stateData, setStateData }) {
  useEffect(() => {
    axios
      .get("http://localhost:3001/api/noAuth/state/?page=1&size=10")
      .then((response) => {
        setStateData(response.data.data);
        console.log(response.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, [token, setStateData]);

  return (
    <div className="page">
      <div className="page-heading">
        <h2>State List</h2>
        <Link className="primary-button" to="/addstates">
          Add State
        </Link>
      </div>
      <section className="table-card">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>State Name</th>
                <th>Country Name</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {stateData.map((state, index) => (
                <tr key={state._id}>
                  <td>{index + 1}</td>
                  <td>{state.stateTitle}</td>
                  <td>{state.country}</td>
                  <td>
                    <div className="row-actions">
                      <Link
                        className="edit-button"
                        to={`/editstates/${state._id}`}
                        state={state}
                      >
                        Edit
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default States;
