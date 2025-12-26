import dotenv from "dotenv";
dotenv.config();

import { fetchAllPatients } from "./api.js";
import { bpScore, tempScore, ageScore } from "./scoring.js";
import { submitResults } from "./submit.js";

const { API_KEY, BASE_URL } = process.env;

async function run() {
  const patients = await fetchAllPatients(API_KEY, BASE_URL);

  const highRisk = [];
  const fever = [];
  const dataIssues = [];

  patients.forEach(p => {
    const bp = bpScore(p.blood_pressure);
    const temp = tempScore(p.temperature);
    const age = ageScore(p.age);
    const total = bp + temp + age;

   
    if (total >= 4) highRisk.push(p.patient_id);


    if (p.temperature !== null && !isNaN(Number(p.temperature)) && Number(p.temperature) >= 99.6) {
      fever.push(p.patient_id);
    }

   
    const bpValid = p.blood_pressure && typeof p.blood_pressure === "string" && p.blood_pressure.includes("/");
    const tempValid = p.temperature !== null && p.temperature !== undefined && !isNaN(Number(p.temperature));
    const ageValid = p.age !== null && p.age !== undefined && !isNaN(Number(p.age));

    if (!bpValid || !tempValid || !ageValid) {
      dataIssues.push(p.patient_id);
    }
  });

  const payload = {
    high_risk_patients: highRisk,
    fever_patients: fever,
    data_quality_issues: dataIssues
  };

  console.log("Submitting results...");
  console.log(await submitResults(API_KEY, BASE_URL, payload));
}

run();
