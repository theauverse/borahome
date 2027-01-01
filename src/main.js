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

    <section class="account-card">
      <h2>Tu espacio ARMY</h2>
      <p>Ingresá a tu cuenta de BORAHOME.</p>

      <form id="login-form">
        <label for="email">Correo electrónico</label>
        <input
          id="email"
          type="email"
          placeholder="Tu correo electrónico"
          autocomplete="username"
          required
        >

        <label for="password">Contraseña</label>
        <input
          id="password"
          type="password"
          placeholder="Tu contraseña"
          autocomplete="current-password"
          required
        >

        <button type="submit" id="login-button">
          Iniciar sesión
        </button>
      </form>

      <div id="session-panel" hidden>
        <p>¡Ya estás dentro de BORAHOME! 💜</p>
        <p id="session-email"></p>
        <button id="logout-button" type="button">
          Cerrar sesión
        </button>
      </div>

      <p id="auth-message" role="status" aria-live="polite">
        Comprobando conexión...
      </p>

      <p class="notice">
        El registro de nuevas cuentas todavía está cerrado.
      </p>
    </section>
  </main>
`

const style = document.createElement('style')

style.textContent = `
  * {
    box-sizing: border-box;
  }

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

  .home {
    width: 100%;
    max-width: 600px;
  }

  h1 {
    color: #e4caff;
    font-size: clamp(42px, 10vw, 68px);
    letter-spacing: 5px;
  }

  .symbol {
    font-size: 48px;
  }

  .subtitle {
    letter-spacing: 4px;
    color: #c9b5ea;
  }

  p {
    line-height: 1.7;
    color: #d5c5e9;
  }

  .account-card {
    margin-top: 35px;
    padding: 28px;
    border: 1px solid #7651a8;
    border-radius: 18px;
    background: rgba(33, 25, 54, 0.85);
    text-align: left;
  }

  .account-card h2,
  .account-card > p {
    text-align: center;
  }

  label {
    display: block;
    margin: 18px 0 8px;
    color: #e4caff;
  }

  input {
    width: 100%;
    padding: 13px;
    border: 1px solid #7651a8;
    border-radius: 9px;
    background: #17132d;
    color: white;
    font-size: 15px;
  }

  button {
    width: 100%;
    margin-top: 22px;
    padding: 14px;
    border: none;
    border-radius: 9px;
    background: #7651a8;
    color: white;
    font-size: 16px;
    font-weight: bold;
    cursor: pointer;
  }

  button:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  #auth-message {
    margin-top: 20px;
    text-align: center;
    overflow-wrap: anywhere;
  }

  .notice {
    font-size: 12px;
    opacity: 0.8;
  }
`

document.head.appendChild(style)

const loginForm = document.querySelector('#login-form')
const loginButton = document.querySelector('#login-button')
const sessionPanel = document.querySelector('#session-panel')
const sessionEmail = document.querySelector('#session-email')
const authMessage = document.querySelector('#auth-message')

const showSession = (session) => {
  if (session) {
    loginForm.hidden = true
    sessionPanel.hidden = false
    sessionEmail.textContent = session.user.email || ''
    authMessage.textContent = 'Sesión iniciada correctamente 💜'
  } else {
    loginForm.hidden = false
    sessionPanel.hidden = true
    sessionEmail.textContent = ''
    authMessage.textContent = 'Ingresá con tu cuenta ARMY.'
  }
}

if (!supabaseUrl || !supabaseKey) {
  authMessage.textContent =
    'Falta configurar la conexión con Supabase.'
  loginButton.disabled = true
} else {
  const supabase = createClient(supabaseUrl, supabaseKey)

  loginForm.addEventListener('submit', async (event) => {
    event.preventDefault()

    const email = document.querySelector('#email').value.trim()
    const password = document.querySelector('#password').value

    loginButton.disabled = true
    loginButton.textContent = 'Ingresando...'
    authMessage.textContent = 'Comprobando tus datos...'

    const { data, error } =
      await supabase.auth.signInWithPassword({
        email,
        password
      })

    if (error) {
      authMessage.textContent =
        'No pudimos iniciar sesión. Revisá tu correo y contraseña.'
      showSession(null)
    } else {
      showSession(data.session)
    }

    loginButton.disabled = false
    loginButton.textContent = 'Iniciar sesión'
  })

  document.querySelector('#logout-button')
    .addEventListener('click', async () => {
      const { error } = await supabase.auth.signOut()

      if (error) {
        authMessage.textContent =
          'No se pudo cerrar la sesión. Intentá nuevamente.'
      } else {
        showSession(null)
      }
    })

  supabase.auth.onAuthStateChange((_event, session) => {
    showSession(session)
  })

    supabase.auth.getSession().then(({ data, error }) => {
    if (error) {
      authMessage.textContent =
        'No pudimos comprobar tu sesión.'
    } else {
      showSession(data.session)
    }
  })
}
