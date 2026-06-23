import MostrarOcultar from './components/mostrarOcultar'
import GenreSelect from './components/GenreSelect'
import './App.css'

function App() {
  const genres = [
    'Acción', 'Comedia', 'Drama', 'Terror', 'Ciencia ficción', 'Romance',
    'Aventura', 'Animación', 'Documental', 'Crimen'
  ]

  return (
    <>
      <div style={{padding: 20}}>
        <h2>Selector de géneros</h2>
        <GenreSelect options={genres} />
        <hr style={{margin: '18px 0'}} />
        <MostrarOcultar />
      </div>
    </>
  )
}

export default App
