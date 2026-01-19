import { Box, Typography } from '@mui/material';
import DataListReactQuery from './challenges/data-fetching/DataListReactQuery';

function App() {
  return (
    <Box
      sx={{
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#050505',
        color: 'white'
      }}
    >
      <Typography variant="h4" component="h4">
        Hacker News Dashboard
      </Typography>

      <DataListReactQuery />
    </Box>
  );
}

export default App;
