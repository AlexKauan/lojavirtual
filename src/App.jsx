import { useState } from 'react'
import './App.css'
import LoginPage from './pages/Login'
import CadastroPage from './pages/Cadastro'
import ProdutosPage from './pages/Produtos'

function App() {
  const [telaAtiva, setTelaAtiva] = useState('login')
  const [carrinho, setCarrinho] = useState([])

  const handleAdicionarAoCarrinho = (produto) => {
    setCarrinho((itensAtuais) => {
      const itemExistente = itensAtuais.find((item) => item.id === produto.id)
      if (itemExistente) {
        return itensAtuais.map((item) =>
          item.id === produto.id ? { ...item, quantidade: item.quantidade + 1 } : item,
        )
      }

      return [
        ...itensAtuais,
        {
          id: produto.id,
          nome: produto.nome,
          preco: produto.preco,
          imagem: produto.imagem,
          quantidade: 1,
        },
      ]
    })
  }

  const handleIncrementarItem = (produtoId) => {
    setCarrinho((itensAtuais) =>
      itensAtuais.map((item) =>
        item.id === produtoId ? { ...item, quantidade: item.quantidade + 1 } : item,
      ),
    )
  }

  const handleDecrementarItem = (produtoId) => {
    setCarrinho((itensAtuais) =>
      itensAtuais
        .map((item) =>
          item.id === produtoId ? { ...item, quantidade: item.quantidade - 1 } : item,
        )
        .filter((item) => item.quantidade > 0),
    )
  }

  const handleLimparCarrinho = () => {
    setCarrinho([])
  }

  return (
    <div
      className={`app-container ${
        telaAtiva === 'produtos' ? 'app-container--produtos' : 'app-container--auth'
      }`}
    >
      {telaAtiva === 'login' && (
        <LoginPage
          onIrParaCadastro={() => setTelaAtiva('cadastro')}
          onLoginSucesso={() => setTelaAtiva('produtos')}
        />
      )}
      {telaAtiva === 'cadastro' && (
        <CadastroPage onIrParaLogin={() => setTelaAtiva('login')} />
      )}
      {telaAtiva === 'produtos' && (
        <ProdutosPage
          onVoltar={() => setTelaAtiva('login')}
          carrinho={carrinho}
          onAdicionarItem={handleAdicionarAoCarrinho}
          onIncrementarItem={handleIncrementarItem}
          onDecrementarItem={handleDecrementarItem}
          onLimparCarrinho={handleLimparCarrinho}
        />
      )}
    </div>
  )
}

export default App
