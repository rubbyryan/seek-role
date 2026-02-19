router.get("/stats", authMiddleware(["admin"]), async (req, res) => {

  const users = await pool.query("SELECT COUNT(*) FROM users");
  const jobs = await pool.query("SELECT COUNT(*) FROM jobs");
  const apps = await pool.query("SELECT COUNT(*) FROM applications");

  const conversion = await pool.query(`
    SELECT
      COUNT(*) FILTER (WHERE status='HIRED')::float /
      NULLIF(COUNT(*),0) * 100 as conversion_rate
    FROM applications
  `);

  res.json({
    total_users: users.rows[0].count,
    total_jobs: jobs.rows[0].count,
    total_applications: apps.rows[0].count,
    conversion_rate: conversion.rows[0].conversion_rate
  });
});
