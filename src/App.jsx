import './App.css'
import HomeCard from './components/HomeCard.jsx'

function App() {
  return (
    <>
      <div id='bg1' className='bg'></div>
      <div id='bg2' className='bg'></div>
      <header>
        <h1 id='main-title'>
          Paricipá en
          <br />
          {"    "}eventos increíbles
          <br />
          {"  "}con Matriz
        </h1>
      </header>
      <main>
        <HomeCard
          title="Inscribite a eventos"
          body="Descubrí reuniones, fiestas y experiencias pensadas para compartir con nuevas personas."
          classes="home-card--reverse"
          image="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80"
          imageAlt="Evento con luces"
          primaryColor="#8b5cf6"
          seed={12}
        />
        <HomeCard
          title="Organizá acontecimientos"
          body="Creá tu evento, reuní a tu comunidad y hacelo realidad desde un solo lugar."
          image="https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=900&q=80"
          imageAlt="Organización de un evento"
          primaryColor="#ec4899"
          seed={27}
        />
        <HomeCard
          title="Conseguí todo lo que necesitás"
          body="Encontrá proveedores, servicios y recursos para que cada detalle quede perfecto."
          classes="home-card--reverse"
          image="https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=900&q=80"
          imageAlt="Escenario iluminado"
          primaryColor="#06b6d4"
          seed={43}
        />
        <HomeCard
          title="Chateá con gente nueva"
          body="Conectá antes, durante y después de cada encuentro con personas que comparten tus intereses."
          image="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80"
          imageAlt="Grupo de amigos"
          primaryColor="#f97316"
          seed={61}
        />
      </main>
    </>
  )
}

export default App
