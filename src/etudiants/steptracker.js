import React, { useState } from "react";

export default function StepTracker() {
  const OBJECTIF = 10000;
  const PAS_LONGUEUR_M = 0.78;

  const [inputPas, setInputPas] = useState("");
  const [pas, setPas] = useState(null);
  const [erreur, setErreur] = useState("");

  const [distanceKm, setDistanceKm] = useState(null);
  const [calories, setCalories] = useState(null);
  const [dureeMin, setDureeMin] = useState(null);
  const [niveau, setNiveau] = useState("");

  const handleCalculer = (e) => {
    e.preventDefault();
    setErreur("");

    if (inputPas === "" || inputPas === null) {
      setErreur("Veuillez entrer un nombre de pas.");
      setPas(null);
      return;
    }

    const valeur = Number(inputPas);

    if (Number.isNaN(valeur)) {
      setErreur("La valeur saisie n'est pas un nombre valide.");
      setPas(null);
      return;
    }

    if (valeur < 0) {
      setErreur("Veuillez entrer une valeur positive.");
      setPas(null);
      return;
    }

    const pasEntier = Math.round(valeur);
    const distance = (pasEntier * PAS_LONGUEUR_M) / 1000;
    const cal = pasEntier * 0.04;
    const duree = pasEntier / 100;

    let niv = "";
    if (pasEntier < 5000) niv = "Sédentaire";
    else if (pasEntier < 10000) niv = "Actif"; 
    else niv = "Très actif"; 

    setPas(pasEntier);
    setDistanceKm(distance);
    setCalories(cal);
    setDureeMin(duree);
    setNiveau(niv);
  };

  const handleReset = () => {
    setInputPas("");
    setPas(null);
    setDistanceKm(null);
    setCalories(null);
    setDureeMin(null);
    setNiveau("");
    setErreur("");
  };

  const pourcentage = pas !== null ? Math.min(100, Math.round((pas / OBJECTIF) * 100)) : 0;

  const getProgressBarClass = () => {
    if (pas === null) return "bg-secondary";
    if (pas < 5000) return "bg-danger";
    if (pas < 10000) return "bg-warning";
    return "bg-success";
  };

  return (
    <div className="container py-4">
      <h1 className="mb-4">StepTracker - Suivi des pas</h1>

      <div className="row">
        <div className="col-md-6">
          <form onSubmit={handleCalculer}>
            <div className="mb-3">
              <label htmlFor="inputPas" className="form-label">
                Nombre de pas (journée)
              </label>
              <input
                id="inputPas"
                type="number"
                min="0"
                step="1"
                className="form-control"
                value={inputPas}
                onChange={(e) => setInputPas(e.target.value)}
                placeholder="Entrez le nombre de pas..."
              />
            </div>

            {erreur && (
              <div className="alert alert-danger" role="alert">
                {erreur}
              </div>
            )}

            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-primary">
                Calculer
              </button>
              <button type="button" className="btn btn-outline-secondary" onClick={handleReset}>
                Réinitialiser
              </button>
            </div>
          </form>

          <hr />

          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Progression vers l'objectif</h5>
              <p className="card-text mb-1">
                Objectif : <strong>{OBJECTIF.toLocaleString()} pas</strong>
              </p>
              <div className="progress" style={{ height: "28px" }}>
                <div
                  className={`progress-bar ${getProgressBarClass()} progress-bar-striped`}
                  role="progressbar"
                  style={{ width: `${pourcentage}%` }}
                  aria-valuenow={pourcentage}
                  aria-valuemin="0"
                  aria-valuemax="100"
                >
                  {pourcentage}% ({pas !== null ? pas.toLocaleString() : 0} pas)
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="row g-3">
            <div className="col-12">
              <div className={`card text-white ${pas === null ? "bg-light text-dark" : pas < 5000 ? "bg-danger" : pas < 10000 ? "bg-warning text-dark" : "bg-success"}`}>
                <div className="card-body">
                  <h5 className="card-title">Niveau d'activité</h5>
                  <p className="card-text fs-4">{niveau || "—"}</p>
                  <small>
                    <strong>Règles :</strong> &lt; 5 000 : Sédentaire • 5 000–9 999 : Actif • ≥ 10 000 : Très actif
                  </small>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card border-primary">
                <div className="card-body">
                  <h6 className="card-title">Distance parcourue</h6>
                  <p className="card-text">
                    {distanceKm !== null ? `${distanceKm.toFixed(2)} km` : "—"}
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card border-danger">
                <div className="card-body">
                  <h6 className="card-title">Calories brûlées estimées</h6>
                  <p className="card-text">
                    {calories !== null ? `${calories.toFixed(0)} kcal` : "—"}
                  </p>
                </div>
              </div>
            </div>

            <div className="col-12">
              <div className="card border-success">
                <div className="card-body">
                  <h6 className="card-title">Durée estimée de marche</h6>
                  <p className="card-text">
                    {dureeMin !== null ? `${dureeMin.toFixed(1)} minutes` : "—"}
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      <footer className="mt-4 text-muted">
        <small>Formules utilisées : pas × 0.78m → distance (m); calories ≈ pas × 0.04; durée ≈ pas ÷ 100.</small>
      </footer>
    </div>
  );
}
