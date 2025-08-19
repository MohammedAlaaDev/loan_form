import logo from './logo.svg';
import './App.css';

import Container from './Container';

function App() {
  let appStyling = {
    backgroundColor: "#272050",
    width: "100vw",
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  }
  return (
    <div className="App" style={appStyling} >
      <Container />
    </div>
  );
}

export default App;
