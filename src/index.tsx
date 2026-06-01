import { render, Text, Box } from 'ink';

function LogReader() {
  return (
    <Box>
      <Text>Log Reader App</Text>
      <Text>Terminal version using React Ink</Text>
    </Box>
  );
}

// Render the component
render(<LogReader />);