import { Component, type ErrorInfo, type ReactNode } from 'react'

interface Props { children: ReactNode }
interface State { erro: string | null }

/** Evita uma tela completamente branca quando um componente falha ao renderizar. */
export class ErroAplicativo extends Component<Props,State> {
  state: State = { erro: null }
  static getDerivedStateFromError(erro: unknown): State {
    return { erro: erro instanceof Error ? erro.message : String(erro) }
  }
  componentDidCatch(erro: Error, info: ErrorInfo) {
    console.error('Falha ao renderizar o Curso Info:', erro, info.componentStack)
  }
  render() {
    if (this.state.erro) return (
      <main className="tela-cheia">
        <h1>Não foi possível abrir o Curso Info</h1>
        <p>O aplicativo encontrou um erro ao montar a tela. Recarregue a página. Se persistir, envie esta mensagem:</p>
        <pre style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{this.state.erro}</pre>
        <button className="botao" onClick={() => location.reload()}>Recarregar aplicativo</button>
      </main>
    )
    return this.props.children
  }
}
