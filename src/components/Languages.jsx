import axios from "axios";
import { useEffect } from "react";
import { Link } from "react-router-dom";

function Languages({ token, langData, setLangData }) {
  useEffect(() => {
    axios
      .get("http://localhost:3001/api/language/?page=1&size=10", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        setLangData(response.data.data);
        console.log(response.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, [token, setLangData]);

  return (
    <div className="page">
      <div className="page-heading">
        <h2>Language List</h2>
        <Link className="primary-button" to="/addlanguages">Add Language</Link>
      </div>
      <section className="table-card">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Language Code</th>
                <th>Language name</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {langData.map((lang, index) => (
                <tr key={lang._id}>
                  <td>{index + 1}</td>
                  <td>{lang.languageCode}</td>
                  <td>{lang.languageName}</td>
                  <td>{lang.status}</td>
                  <td>
                    <div className="row-actions">
                      <Link className="edit-button" to={`/editlanguages/${lang._id}`} state={lang}>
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

export default Languages;
