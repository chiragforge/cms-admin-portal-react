import axios from "axios";
import { useEffect } from "react";
import {Link} from "react-router-dom";

function Countries({ token, countryData, setCountryData }) {
  useEffect(() => {
    axios
      .get("http://localhost:3001/api/noAuth/country/?page=1&size=10")
      .then((response) => {
        setCountryData(response.data.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, [token, setCountryData]);

  return (
    <div className="page">
      <div className="page-heading">
        <h2>Country List</h2>
        <Link className="primary-button" to="/addcountry">Add Country</Link>
      </div>
      <section className="table-card">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Country Title</th>
                <th>ISDN Code</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {countryData.map((country, index) => (
                <tr key={country._id}>
                  <td>{index + 1}</td>
                  <td>{country.countryTitle}</td>
                  <td>{country.isdnCode}</td>
                  <td>
                    <div className="row-actions">
                      <Link className="edit-button" to={`/editcountry/${country._id}`} state={country}>
                      Edit</Link>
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

export default Countries;
