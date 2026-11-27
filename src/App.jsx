import { Navigate, Route, Routes } from "react-router-dom";
import { useState } from "react";
import "./App.css";
import Home from "./components/Home";
import Header from "./components/Header";
import Login from "./components/Login";
import Countries from "./components/Countries";
import AddCountry from "./crud/country/AddCountry";
import EditCountry from "./crud/country/EditCountry";
import Languages from "./components/Languages";
import AddLang from "./crud/lang/AddLang";
import EditLang from "./crud/lang/EditLang";
import States from "./components/States";
import AddState from "./crud/state/AddState";
import EditState from "./crud/state/EditState";

function App() {
  const [token, setToken] = useState();
  const [state, setState] = useState([]);
  const [lang, setLang] = useState([]);
  const [country, setCountry] = useState([]);

  function handleLogin(responseData) {
    console.log(responseData.data);
    setToken(responseData.data);
  }

  function page(component) {
    return token ? (
      <Header>{component}</Header>
    ) : (
      <Navigate to="/login" replace />
    );
  }

  return (
    <>
      <Routes>
        <Route
          path="/login"
          element={
            token ? (
              <Navigate to="/" replace />
            ) : (
              <Login onLogin={handleLogin} />
            )
          }
        />
        <Route path="/" element={page(<Home token={token} />)} />
        <Route
          path="/country"
          element={page(
            <Countries
              token={token}
              countryData={country}
              setCountryData={setCountry}
            />,
          )}
        />
        <Route
          path="/addcountry"
          element={page(
            <AddCountry
              token={token}
              countryData={country}
              setCountryData={setCountry}
            />,
          )}
        />
        <Route
          path="/editcountry/:id"
          element={page(
            <EditCountry
              token={token}
              countryData={country}
              setCountryData={setCountry}
            />,
          )}
        />
        <Route
          path="/languages"
          element={page(
            <Languages token={token} langData={lang} setLangData={setLang} />,
          )}
        />
        <Route
          path="/addlanguages"
          element={page(
            <AddLang token={token} langData={lang} setLangData={setLang} />,
          )}
        />
        <Route
          path="/editlanguages/:id"
          element={page(
            <EditLang token={token} langData={lang} setLangData={setLang} />,
          )}
        />
        <Route
          path="/states"
          element={page(
            <States token={token} stateData={state} setStateData={setState} />,
          )}
        />
        <Route
          path="/addstates"
          element={page(
            <AddState
              token={token}
              stateData={state}
              setStateData={setState}
            />,
          )}
        />
        <Route
          path="/editstates/:id"
          element={page(
            <EditState
              token={token}
              stateData={state}
              setStateData={setState}
            />,
          )}
        />
        <Route
          path="*"
          element={<Navigate to={token ? "/" : "login"} replace />}
        />
      </Routes>
    </>
  );
}

export default App;
