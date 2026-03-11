import styled from 'styled-components';

const Container = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
`;

function App() {
  return (
    <Container>
      <h1>Hello World</h1>
    </Container>
  );
}

export default App;
