
export function bpScore(bpString) {
  if (!bpString || typeof bpString !== "string") return 0;

  const parts = bpString.split("/");
  if (parts.length !== 2) return 0;

  const systolic = Number(parts[0]);
  const diastolic = Number(parts[1]);

  if (isNaN(systolic) || isNaN(diastolic)) return 0;


  let systolicStage = 0;
  let diastolicStage = 0;

  if (systolic >= 140) systolicStage = 3;
  else if (systolic >= 130) systolicStage = 2;
  else if (systolic >= 120) systolicStage = 1;
  else systolicStage = 0;

  if (diastolic >= 90) diastolicStage = 3;
  else if (diastolic >= 80) diastolicStage = 2;
  else if (diastolic < 80) diastolicStage = 0;


  return Math.max(systolicStage, diastolicStage);
}

export function tempScore(temp) {
  if (temp === null || temp === undefined || isNaN(Number(temp))) return 0;
  const t = Number(temp);
  if (t >= 101) return 2;
  if (t >= 99.6) return 1;
  return 0;
}

export function ageScore(age) {
  if (age === null || age === undefined || isNaN(Number(age))) return 0;
  const a = Number(age);
  if (a > 65) return 2;
  if (a >= 40) return 1;
  if (a < 40) return 1; 
  return 0;
}
