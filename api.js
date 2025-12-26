const delay = ms => new Promise(r => setTimeout(r, ms));
const MAX_RETRIES = 3;

export async function fetchAllPatients(apiKey, baseUrl) {
  let page = 1;
  let patients = [];
  let more = true;

  while (more) {
    let tries = 0;
    const url = `${baseUrl}/patients?page=${page}`;

    while (tries < MAX_RETRIES) {
      try {
        const res = await fetch(url, {
          headers: { "x-api-key": apiKey }
        });

        if ([429, 500, 503].includes(res.status)) {
          tries++;
          await delay(500 * tries);
          continue;
        }

        const data = await res.json();
        patients.push(...(data.patients || []));
        more = data.patients?.length === 5;
        break;

      } catch {
        tries++;
        await delay(500 * tries);
      }
    }
    page++;
  }
  return patients;
}
