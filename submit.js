export async function submitResults(apiKey, baseUrl, payload) {
  const res = await fetch(`${baseUrl}/submit-assessment`, {
    method: "POST",
    headers: {
      "x-api-key": apiKey,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  return res.json();
}
