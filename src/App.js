import logo from './logo.svg';
import './App.css';
import MiComponente from './MiComponente';
import { SegundoComponente } from './SegundoComponente';
import { TercerComponente } from './TercerComponente';
import { EventosComponente } from './EventosComponente';

function App() {

  const ficha_medica = {
    altura: "187cm",
    grupo: "H+",
    estado: "Bueno",
    alergias: "Ninguna",
  }
  const numero = 123456;
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Bienvenido al master en React
        </p>
        <p>{JSON.stringify(ficha_medica)}</p>
        
        {/* Comentario */}
        <div>
          <hr/>
          <EventosComponente/>
          <hr/>
          <TercerComponente 
            nombre={"1"}
            apellidos="Robles"
            ficha= {ficha_medica}
          />

          <hr/>
          <MiComponente />
          <hr/>
          <SegundoComponente />
          
        </div>
      </header>
    </div>
  );
}

export default App;
