const endpoint = "https://aistatuswatch.com/api/status/claude";

async function checkClaudeStatus() {
  const response = await fetch(endpoint);

  if (!response.ok) {
    throw new Error(`Status request failed: ${response.status}`);
  }

  const status = await response.json();

  console.log(`Claude status: ${status.status}`);
  console.log(`Description: ${status.description}`);
  console.log(`Active incidents: ${status.activeIncidents}`);

  if (status.status !== "operational") {
    console.log("Recent incidents:");
    for (const incident of status.recentIncidents) {
      console.log(`- ${incident.name}: ${incident.url}`);
    }
  }
}

checkClaudeStatus().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
