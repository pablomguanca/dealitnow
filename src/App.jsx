// App del dueño (panel, editor, portfolios y cuenta) con React Router v6.

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { DealitProvider } from './context/DealitContext.jsx';
import { AuthScreen } from './components/auth/AuthScreen.jsx';
import { Bienvenida } from './components/auth/Bienvenida.jsx';
import { TopBar } from './components/layout/TopBar.jsx';
import { Lateral } from './components/layout/Lateral.jsx';
import { TabBar } from './components/layout/TabBar.jsx';
import { EditorSidebar } from './components/editor/EditorSidebar.jsx';
import { DocumentPreview } from './components/preview/DocumentPreview.jsx';
import { ProposalsPanel } from './components/dashboard/ProposalsPanel.jsx';
import { PortfoliosPanel } from './components/dashboard/PortfoliosPanel.jsx';
import { ResultsPanel } from './components/dashboard/ResultsPanel.jsx';
import { AccountPanel } from './components/account/AccountPanel.jsx';
import { AppModals } from './components/modals/AppModals.jsx';

function DealitWorkspace() {
  return (
    <DealitProvider>
      <AuthScreen />
      <Bienvenida />
      <Lateral />
      <TopBar />
      <main className="app" id="app">
        <EditorSidebar />
        {/* Ocultar y mostrar el editor: arriba a la izquierda, en la franja de arriba del editor,
            y en el mismo lugar con el editor cerrado (_editor.scss, hoja.js). */}
        <button type="button" className="alternar-editor" id="alternar-editor" data-accion="alternar-editor" aria-controls="editor-cuerpo" aria-expanded="true" aria-label="Ocultar el editor" title="Ocultar el editor">
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <rect x="1.75" y="2.75" width="12.5" height="10.5" rx="2.25" />
            <path d="M6.25 2.75v10.5" />
          </svg>
        </button>
        <DocumentPreview />
      </main>
      <ProposalsPanel />
      <PortfoliosPanel />
      <ResultsPanel />
      <AccountPanel />
      <TabBar />
      <AppModals />
    </DealitProvider>
  );
}

export function App() {
  return (
    <Routes>
      <Route path="/" element={<DealitWorkspace seccion="panel" />} />
      <Route path="/plantillas" element={<DealitWorkspace seccion="plantillas" />} />
      <Route path="/clientes" element={<DealitWorkspace seccion="clientes" />} />
      <Route path="/portafolios" element={<DealitWorkspace seccion="portafolios" />} />
      <Route path="/resultados" element={<DealitWorkspace seccion="resultados" />} />
      <Route path="/cuenta" element={<DealitWorkspace seccion="cuenta" />} />
      <Route path="/propuesta/:id" element={<DealitWorkspace seccion="editor" modo="propuesta" />} />
      <Route path="/editar-portafolio/:id" element={<DealitWorkspace seccion="editor" modo="portafolio" />} />
      {/* Link de verificación del email (controlador/accion-email.js): se muestra el panel. */}
      <Route path="/accion" element={<DealitWorkspace seccion="panel" />} />
      {/* Entradas desde la landing (controlador/sesion.js): editor sin cuenta o login; después la dirección vuelve a /. */}
      <Route path="/empezar" element={<DealitWorkspace seccion="panel" />} />
      <Route path="/ingresar" element={<DealitWorkspace seccion="panel" />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

// App del dueño con su router. Los links de cliente cargan ClienteApp.jsx en su lugar.
export default function AppDueno() {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
}
