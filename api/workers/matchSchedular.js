const cron = require("node-cron");

cron.schedule("0 1 * * *", async () => {
  console.log("Running daily matching batch...");
  // fetch new jobs + profiles
  // call matching service
  // store match scores
});
