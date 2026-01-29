import { Grid, Paper, Typography, Box } from '@mui/material';


export default function Home() {
  return (
    
    <Box>
      <Typography variant="h1" sx={{fontSize:'5rem', fontWeight :700}} gutterBottom  >
        Dashboard
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
  This dashboard provides a high-level overview of system activity and key
  performance indicators. It is designed to help administrators quickly
  understand usage trends, monitor growth, and identify areas that require
  attention. The metrics below represent real-time data aggregated from
  different modules of the application.
</Typography>

      <Grid container spacing={3}>
        {/* CARD 1 */}
        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="outlined" color="text.secondary">
              Total Users
            </Typography>
            <Typography variant="h4">
              1,245
            </Typography>
          </Paper>
        </Grid>

        {/* CARD 2 */}
        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="outlined" color="text.secondary">
              Revenue
            </Typography>
            <Typography variant="h4">
              ₹82,300
            </Typography>
          </Paper>
        </Grid>

        {/* CARD 3 */}
        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="outlined" color="text.secondary">
              Active Sessions
            </Typography>
            <Typography variant="h4">
              312
            </Typography>
          </Paper>
        </Grid>

        {/* BIG CARD */}
        <Grid item xs={12}>
          <Paper elevation={1} sx={{ p: 3, height: 200 }}>
            <Typography variant="h6" gutterBottom>
              Overview
            </Typography>
           <Typography color="text.secondary">
  The overview section summarizes overall system performance and recent
  activity across the platform. It can be used to highlight important trends,
  display system health indicators, or surface critical alerts. In a complete
  implementation, this area would typically include visual analytics such as
  charts, timelines, or recent user actions to support quick decision-making.
</Typography>

          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
