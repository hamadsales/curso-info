import { APK } from '../data/apk'
import { dispensarConvite, ehAndroid, noApk } from '../estado/android'
import { useSincronizacao } from '../estado/sincronizacao'
import { irPara } from '../rotas'
import { Icone } from '../componentes/Icone'
import { Voltar } from '../componentes/Voltar'

const TAMANHO = APK.disponivel ? `${Math.round(APK.bytes / 1000)} kB` : ''

export function Android() {
  const nuvem = useSincronizacao()
  return (
    <div className="pagina">
      <Voltar para="/" /><h1>Aplicativo para Android</h1>
      <section className="secao cartao">
        {noApk ? <p>Você já está usando o Curso Info. O conteúdo se atualiza sozinho.</p> : <p>A versão Android independente está em preparação.</p>}
        {APK.disponivel ? (
          <>
            <a className="botao" href={`./${APK.arquivo}`} download="curso-info.apk" onClick={dispensarConvite}><Icone nome="baixar" /> Baixar o APK</a>
            <p className="apagado">Versão {APK.versao} · {TAMANHO} · Android {APK.androidMinimo} ou mais recente</p>
          </>
        ) : (
          <p className="aviso-local">O APK do aplicativo anterior foi retirado desta cópia para impedir que você instale, por engano, o aplicativo das leis. O download será liberado quando a versão própria do Curso Info estiver compilada e assinada.</p>
        )}
        {!ehAndroid && <p className="apagado">O APK será destinado a aparelhos Android. A versão web funciona também em computadores e iPhones.</p>}
      </section>
      <section className="secao cartao">
        <h2>Como instalar</h2>
        <ol className="passos">
          <li>Quando a versão Android independente estiver disponível, baixe o APK e toque em “Abrir”.</li>
          <li>Se o Android pedir, permita que o navegador instale apps desconhecidos.</li>
          <li>Toque em “Instalar” e abra pelo ícone do Curso Info.</li>
        </ol>
      </section>
      <section className="secao cartao">
        <h2>E o meu progresso?</h2>
        <p>O progresso do Curso Info ficará separado do aplicativo das leis, tanto neste navegador quanto na sincronização pelo GitHub Gist.</p>
        {nuvem.ligada ? <p>A sincronização deste Curso Info está conectada à sua conta do GitHub.</p>
          : <><p>Você poderá ativar o “Salvar no GitHub” nos ajustes para levar o progresso entre aparelhos.</p><button className="botao botao-discreto" onClick={() => irPara('/ajustes')}>Salvar no GitHub</button></>}
      </section>
    </div>
  )
}

/** Convite curto no topo da trilha, só para quem está no navegador de um Android. */
export function ConviteAndroid() {
  return (
    <div className="nuvem nuvem-alerta convite">
      <button onClick={() => irPara('/android')}><Icone nome="baixar" tamanho={17} /><span>Curso Info para Android</span><b>Em breve</b></button>
      <button className="convite-fechar" onClick={dispensarConvite} aria-label="Dispensar o convite"><Icone nome="fechar" tamanho={15} /></button>
    </div>
  )
}
