
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

const app = document.querySelector('#app')

app.innerHTML = `
  <main class="home">
    <div class="symbol">✦ 💜 ✦</div>
    <h1>BORAHOME</h1>
    <p class="subtitle">YOUR PURPLE PLACE</p>

    <h2>¡Bienvenida a casa, ARMY!</h2>

    <p>
      Un lugar para encontrarnos, compartir nuestra pasión
      por BTS y crear amistades que crucen fronteras.
    </p>

    <p>Conectá. Compartí. Hacé amistades.</p>

    <div id="connection">Conectando con nuestro universo...</div>
  </main>
`

const style = document.createElement('style')

style.textContent = `
  * { box-sizing: border-box; }

  body {
    margin: 0;
    min-height: 100vh;
    display: grid;
    place-items: center;
    padding: 24px;
    text-align: center;
    font-family: Arial, sans-serif;
    color: white;
    background: radial-gradient(
      ellipse at top, #553879, #17132d 70%
    );
  }

  .home { max-width: 600px; }

  h1 {
    color: #e4caff;
    font-size: clamp(42px, 10vw, 68px);
    letter-spacing: 5px;
  }

  .symbol { font-size: 48px; }
  .subtitle { letter-spacing: 4px; color: #c9b5ea; }
  h2 { margin-top: 40px; }
  p { line-height: 1.7; color: #d5c5e9; }

  #connection {
    margin-top: 30px;
    color: #e4caff;
    font-size: 14px;
  }
`

document.head.appendChild(style)

if (!supabaseUrl || !supabaseKey) {
  document.querySelector('#connection').textContent =
    'Falta configurar la conexión con Supabase.'
} else {
  const supabase = createClient(supabaseUrl, supabaseKey)

  document.querySelector('#connection').textContent =
    '💜 BORAHOME está preparada para conectar.'

  console.log('Supabase inicializado:', !!supabase)
}
