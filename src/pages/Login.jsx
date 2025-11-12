import { useState } from 'react'

function LoginPage({ onIrParaCadastro, onLoginSucesso }) {
  const [formData, setFormData] = useState({
    nome: '',
    senha: '',
  })

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((dados) => ({
      ...dados,
      [name]: value,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    console.log('Login efetuado:', formData)
    if (onLoginSucesso) {
      onLoginSucesso(formData)
    }
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h1>Login</h1>
      <p className="form-description">
        Informe seu nome e senha para acessar a loja virtual.
      </p>
      <label>
        Nome
        <input
          type="text"
          name="nome"
          value={formData.nome}
          onChange={handleChange}
          placeholder="Digite seu nome"
          required
        />
      </label>
      <label>
        Senha
        <input
          type="password"
          name="senha"
          value={formData.senha}
          onChange={handleChange}
          placeholder="Digite sua senha"
          required
        />
      </label>
      <div className="form-actions">
        <button type="submit" className="primary-button">
          Entrar
        </button>
        <button type="button" className="secondary-button" onClick={onIrParaCadastro}>
          Criar conta
        </button>
      </div>
    </form>
  )
}

export default LoginPage

