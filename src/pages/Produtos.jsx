import { useMemo, useState } from 'react'

const categoriasMock = ['Meninos', 'Meninas', 'Bebês', 'Calçados', 'Acessórios', 'Polos']

const produtosMock = [
  {
    id: 1,
    categoria: 'Meninos',
    nome: 'Polo Listrada Kids',
    descricao: 'Modelagem reta em algodão sustentável com gola contraste.',
    preco: 279.9,
    imagem:
      'https://images.unsplash.com/photo-1603251579431-8041402bdeda?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 2,
    categoria: 'Meninas',
    nome: 'Vestido Piquet Infantil',
    descricao: 'Silhueta evasê em malha piquet com detalhe de crocodilo bordado.',
    preco: 329.9,
    imagem:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 3,
    categoria: 'Meninos',
    nome: 'Moletom Premium Kids',
    descricao: 'Interior flanelado macio e estampa exclusiva Lacoste Kids.',
    preco: 389.9,
    imagem:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 4,
    categoria: 'Calçados',
    nome: 'Tênis Court Kids',
    descricao: 'Solado emborrachado e palmilha anatômica para máximo conforto.',
    preco: 359.9,
    imagem:
      'https://images.unsplash.com/photo-1514986888952-8cd320577b68?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 5,
    categoria: 'Bebês',
    nome: 'Conjunto Pima Cotton',
    descricao: 'Calça e blusa em algodão pima, perfeitos para o dia a dia.',
    preco: 419.9,
    imagem:
      'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 6,
    categoria: 'Acessórios',
    nome: 'Boné Signature Kids',
    descricao: 'Ajuste regulável e assinatura Lacoste em alto relevo.',
    preco: 189.9,
    imagem:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 7,
    categoria: 'Polos',
    nome: 'Polo Stretch Icon',
    descricao: 'Malha piquet com elastano e crocodilo clássico bordado.',
    preco: 339.9,
    imagem:
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 8,
    categoria: 'Meninas',
    nome: 'Saia Plissada Kids',
    descricao: 'Cintura confortável e movimento fluido para brincar.',
    preco: 249.9,
    imagem:
      'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 9,
    categoria: 'Calçados',
    nome: 'Slide Lacoste Kids',
    descricao: 'Solado ergonomico e tiras acolchoadas com logo.',
    preco: 219.9,
    imagem:
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 10,
    categoria: 'Acessórios',
    nome: 'Mochila Mini Croc',
    descricao: 'Compartimentos inteligentes e acabamento impermeável.',
    preco: 299.9,
    imagem:
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=80',
  },
]

function ProdutosPage({
  onVoltar,
  carrinho,
  onAdicionarItem,
  onIncrementarItem,
  onDecrementarItem,
  onLimparCarrinho,
}) {
  const [categoriaAtiva, setCategoriaAtiva] = useState(categoriasMock[0])
  const totalItens = carrinho.reduce((total, item) => total + item.quantidade, 0)
  const totalValor = carrinho.reduce((total, item) => total + item.preco * item.quantidade, 0)
  const produtosFiltrados = useMemo(
    () => produtosMock.filter((produto) => produto.categoria === categoriaAtiva),
    [categoriaAtiva],
  )

  return (
    <section className="products-page">
      <header className="products-hero">
        <div className="products-hero-content">
          <span className="hero-kicker">Coleção Infantil • Outono 2025</span>
          <h1>Clássicos Lacoste em tamanhos para os pequenos</h1>
          <p>
            Descubra polos icônicas, vestidos piquet e sneakers versáteis pensados para acompanhar
            cada momento com conforto e estilo.
          </p>
        </div>
        <div className="products-hero-actions">
          <button type="button" className="secondary-button" onClick={onVoltar}>
            Sair da conta
          </button>
        </div>
      </header>

      <div className="products-toolbar">
        <div className="breadcrumbs">
          <span>Início</span>
          <span>Infantil</span>
        </div>
        <div className="filter-group">
          {categoriasMock.map((categoria, index) => (
            <button
              key={categoria}
              type="button"
              className={`filter-chip ${categoriaAtiva === categoria ? 'is-active' : ''}`}
              onClick={() => setCategoriaAtiva(categoria)}
              aria-pressed={categoriaAtiva === categoria}
            >
              {categoria}
            </button>
          ))}
        </div>
      </div>

      <div className="products-layout">
        <div className="products-grid">
          {produtosFiltrados.map((produto) => (
            <article key={produto.id} className="product-card">
              <div className="product-image-wrapper">
                <img src={produto.imagem} alt={produto.nome} loading="lazy" />
              </div>
              <div className="product-card-body">
                <h2>{produto.nome}</h2>
                <p>{produto.descricao}</p>
                <span className="product-price">
                  {produto.preco.toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL',
                  })}
                </span>
                <button
                  type="button"
                  className="primary-button"
                  onClick={() => onAdicionarItem(produto)}
                >
                  Adicionar ao carrinho
                </button>
              </div>
            </article>
          ))}
          {produtosFiltrados.length === 0 && (
            <div className="products-empty">
              <h3>Logo mais</h3>
              <p>
                Estamos preparando novidades para a categoria{' '}
                <strong>{categoriaAtiva.toLowerCase()}</strong>. Enquanto isso, explore outros
                destaques da coleção.
              </p>
            </div>
          )}
        </div>

        <aside className="cart-panel" aria-live="polite">
          <header className="cart-header">
            <div>
              <span className="cart-kicker">Minha sacola</span>
              <h2>
                {totalItens > 0
                  ? `${totalItens} ${totalItens === 1 ? 'item' : 'itens'} selecionados`
                  : 'Seu carrinho está vazio'}
              </h2>
            </div>
            {totalItens > 0 && (
              <button type="button" className="toolbar-button" onClick={onLimparCarrinho}>
                Limpar sacola
              </button>
            )}
          </header>

          {totalItens === 0 ? (
            <div className="cart-empty">
              <p>
                Adicione seus favoritos à sacola para continuar. Nossas peças infantis unem conforto
                e estilo atemporal.
              </p>
            </div>
          ) : (
            <>
              <ul className="cart-items">
                {carrinho.map((item) => (
                  <li key={item.id} className="cart-item">
                    <div className="cart-item-media">
                      <img src={item.imagem} alt={item.nome} loading="lazy" />
                    </div>
                    <div className="cart-item-info">
                      <h3>{item.nome}</h3>
                      <span className="cart-item-price">
                        {item.preco.toLocaleString('pt-BR', {
                          style: 'currency',
                          currency: 'BRL',
                        })}
                      </span>
                      <div className="quantity-control">
                        <button
                          type="button"
                          className="toolbar-button"
                          onClick={() => onDecrementarItem(item.id)}
                          aria-label={`Remover uma unidade de ${item.nome}`}
                        >
                          −
                        </button>
                        <span aria-live="polite">{item.quantidade}</span>
                        <button
                          type="button"
                          className="toolbar-button"
                          onClick={() => onIncrementarItem(item.id)}
                          aria-label={`Adicionar uma unidade de ${item.nome}`}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="cart-summary">
                <div className="cart-summary-row">
                  <span>Subtotal</span>
                  <strong>
                    {totalValor.toLocaleString('pt-BR', {
                      style: 'currency',
                      currency: 'BRL',
                    })}
                  </strong>
                </div>
                <p>Ganhe frete grátis a partir de R$ 499. Trocas fáceis em toda a coleção.</p>
                <button type="button" className="primary-button cart-checkout-button">
                  Finalizar compra
                </button>
              </div>
            </>
          )}
        </aside>
      </div>

      <footer className="products-footer">
        <strong>Frete grátis para compras a partir de R$ 499.</strong>
        <span>Trocas easy-exchange em até 30 dias. Parcelamento em até 6x sem juros.</span>
      </footer>
    </section>
  )
}

export default ProdutosPage

