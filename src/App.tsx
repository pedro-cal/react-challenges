import { Box, Typography } from '@mui/material';
import DataListReactQuery from './challenges/data-fetching/DataListReactQuery';
import { FeatureFlagsPropDrilling } from './challenges/feature-flags-prop-drilling';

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
        React Challenges
      </Typography>

      {/* <DataListReactQuery /> */}
      <FeatureFlagsPropDrilling />
    </Box>
  );
}

export default App;
