import { useEffect } from 'react'

export default function App() {
  useEffect(() => {
    const script = document.createElement('script')
    // BASE_URL inclui a subpasta do projeto no GitHub Pages.
    script.src = import.meta.env.BASE_URL + 'fluxora-app.js'
    script.dataset.fluxoraApp = 'true'
    document.body.appendChild(script)

    return () => {
      script.remove()
    }
  }, [])

  return (
    <div className="app-shell">
      <aside>
        <div className="brand">
          <img src={import.meta.env.BASE_URL + 'fluxora-logo.png'} alt="Fluxora" />
        </div>
        <small>GESTÃO DE FLUXO</small>
        <nav id="nav" aria-label="Navegação principal">
          <button data-page="dashboard">▦ Visão geral</button>
          <button data-page="projects">▣ Projetos</button>
          <button data-page="requests">▤ Solicitações</button>
          <button data-page="approvals">
            ✓ Aprovações <b id="pending">0</b>
          </button>
          <button data-page="tasks">◷ Minhas tarefas</button>
          <button data-page="reports">▥ Relatórios</button>
          <button data-page="team">⚙ Usuários e permissões</button>
        </nav>
        <div className="user">GS · Usuário de demonstração</div>
      </aside>

      <main>
        <header>
          <span id="crumb">Visão geral</span>
          <label>
            Perfil de demonstração
            <select id="role" defaultValue="manager">
              <option value="manager">Gestor do Projeto</option>
              <option value="executor">Executor / Analista</option>
              <option value="requester">Solicitante</option>
            </select>
          </label>
        </header>
        <section id="app" />
        <footer>Fluxora · Protótipo acadêmico · Dados salvos neste navegador</footer>
      </main>

      <dialog id="modal">
        <form method="dialog">
          <h2 id="mtitle" />
          <div id="mbody" />
          <div className="actions">
            <button className="btn" formNoValidate>
              Cancelar
            </button>
            <button className="btn primary" id="msubmit" type="button">
              Salvar
            </button>
          </div>
        </form>
      </dialog>
      <div id="toast" role="status" aria-live="polite" />
    </div>
  )
}
