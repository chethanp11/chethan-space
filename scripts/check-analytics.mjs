// Read-only production smoke check. No credentials or traffic figures in build logs.
if (process.env.VERCEL_ENV === 'production') {
  const { trafficReport } = await import('../lib/traffic.ts');
  const report = await trafficReport(30);
  for (const [metric, result] of Object.entries(report)) {
    const error = String(result.reason?.message);
    const status = result.status === 'fulfilled' ? 'OK' :
      /^(Analytics HTTP [0-9]{3}|Missing project token|Invalid analytics (totals|breakdown))$/.test(error) ? error : 'Unavailable';
    console.info('Analytics check', metric, status);
  }
}
