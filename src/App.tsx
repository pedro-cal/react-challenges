import { Box, Typography } from '@mui/material';

function App() {
  return (
    <Box
      sx={{
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#050505',
        color: 'white'
      }}
    >
      <Typography variant="h4" component="h4">
        Hacker News Dashboard
      </Typography>
    </Box>
  );
}

export default App;
