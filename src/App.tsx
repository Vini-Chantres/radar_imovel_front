import { useEffect, useState, type FormEvent } from 'react'

type Usuario = { email: string; imobiliariaId: string | null; papel: string }

export default function App() {
  const [usuario, setUsuario] = useState<Usuario | null>(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  async function carregarUsuario() {
    const r = await fetch('/api/auth/eu')
    setUsuario(r.ok ? await r.json() : null)
    setCarregando(false)
  }

  useEffect(() => {
    carregarUsuario()
  }, [])

  async function entrar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const dados = new FormData(e.currentTarget)
    const r = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: dados.get('email'), senha: dados.get('senha') }),
    })
    if (!r.ok) return setErro('E-mail ou senha inválidos.')
    setErro('')
    await carregarUsuario()
  }

  async function sair() {
    await fetch('/api/auth/logout', { method: 'POST' })
    setUsuario(null)
  }

  if (carregando) return null

  if (usuario)
    return (
      <main>
        <h1>Radar Imóvel</h1>
        <p>
          Logado como {usuario.email} ({usuario.papel})
        </p>
        <button onClick={sair}>Sair</button>
      </main>
    )

  return (
    <form onSubmit={entrar}>
      <h1>Radar Imóvel</h1>
      <input name="email" type="email" placeholder="E-mail" autoComplete="username" required />
      <input name="senha" type="password" placeholder="Senha" autoComplete="current-password" required />
      {erro && <p role="alert">{erro}</p>}
      <button>Entrar</button>
    </form>
  )
}
