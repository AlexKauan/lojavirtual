import { useState } from 'react'

function CadastroPage({ onIrParaLogin }) {
  const [formData, setFormData] = useState({
    nome: '',
    cpf: '',
    email: '',
    senha: '',
    endereco: '',
    telefone: '',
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
    console.log('Cadastro enviado:', formData)
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h1>Cadastro</h1>
      <p className="form-description">
        Preencha os dados abaixo para criar sua conta.
      </p>
      <label>
        Nome completo
        <input
          type="text"
          name="nome"
          value={formData.nome}
          onChange={handleChange}
          placeholder="Digite seu nome completo"
          required
        />
      </label>
      <label>
        CPF
        <input
          type="text"
          name="cpf"
          value={formData.cpf}
          onChange={handleChange}
          placeholder="000.000.000-00"
          required
        />
      </label>
      <label>
        E-mail
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="seuemail@exemplo.com"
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
          placeholder="Crie uma senha"
          required
        />
      </label>
      <label>
        Endereço
        <input
          type="text"
          name="endereco"
          value={formData.endereco}
          onChange={handleChange}
          placeholder="Rua, número, bairro"
          required
        />
      </label>
      <label>
        Telefone
        <input
          type="tel"
          name="telefone"
          value={formData.telefone}
          onChange={handleChange}
          placeholder="(00) 00000-0000"
          required
        />
      </label>
      <div className="form-actions">
        <button type="submit" className="primary-button">
          Registrar
        </button>
        <button type="button" className="secondary-button" onClick={onIrParaLogin}>
          Voltar para o login
        </button>
      </div>
    </form>
  )
}

export default CadastroPage



