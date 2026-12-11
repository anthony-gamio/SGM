import React, { useEffect, useState } from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';
import { ParishProvider, useParish } from './context/ParishContext';
import Header from './components/Header';
import Footer from './components/Footer';
import InteractiveModals from './components/InteractiveModals';
import HomeView from './components/views/HomeView';
import SchedulesView from './components/views/SchedulesView';
import SacramentsView from './components/views/SacramentsView';
import CalendarView from './components/views/CalendarView';
import CommunityView from './components/views/CommunityView';
import WorksSupportView from './components/views/WorksSupportView';
import AdminPanel from './components/admin/AdminPanel';

function ParishShell() {
  const { toast, setToast } = useParish();
  const [activeSection, setActiveSection] = useState('inicio');
  const [scrollTarget, setScrollTarget] = useState(null);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [modalState, setModalState] = useState(null);

  const handleNavigate = (sectionId, optionalAnchor = null) => {
    setIsAdminOpen(false);
    setActiveSection(sectionId);
    setScrollTarget(optionalAnchor);
  };

  useEffect(() => {
    if (!scrollTarget) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [activeSection, isAdminOpen, scrollTarget]);

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-charcoal">
      <Header
        activeSection={activeSection}
        onNavigate={handleNavigate}
        isAdminOpen={isAdminOpen}
        onToggleAdmin={() => {
          setIsAdminOpen((prev) => !prev);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Notificación flotante cálida */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 max-w-md bg-marian-dark text-white px-4 py-3.5 rounded-2xl shadow-2xl border border-gold/40 flex items-center gap-3 animate-toast">
          {toast.type === 'info' ? (
            <Info className="w-5 h-5 text-gold shrink-0" />
          ) : (
            <CheckCircle2 className="w-5 h-5 text-[#4ADE80] shrink-0" />
          )}
          <span className="text-xs sm:text-sm font-medium">{toast.message}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="text-white/60 hover:text-white ml-1"
            aria-label="Cerrar aviso"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <main className="flex-1">
        {isAdminOpen ? (
          <AdminPanel onExitAdmin={() => setIsAdminOpen(false)} />
        ) : (
          <>
            {activeSection === 'inicio' && (
              <HomeView onNavigate={handleNavigate} onOpenModal={setModalState} />
            )}
            {activeSection === 'horarios' && (
              <SchedulesView
                onOpenModal={setModalState}
                onOpenAdmin={() => {
                  setIsAdminOpen(true);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            )}
            {activeSection === 'tramites' && (
              <SacramentsView onOpenModal={setModalState} />
            )}
            {activeSection === 'calendario' && (
              <CalendarView onNavigate={handleNavigate} onOpenModal={setModalState} />
            )}
            {activeSection === 'comunidad' && (
              <CommunityView
                scrollTarget={scrollTarget}
                onClearScrollTarget={() => setScrollTarget(null)}
                onOpenModal={setModalState}
              />
            )}
            {activeSection === 'obras' && (
              <WorksSupportView onNavigate={handleNavigate} onOpenModal={setModalState} />
            )}
          </>
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      <InteractiveModals modalState={modalState} onClose={() => setModalState(null)} />
    </div>
  );
}

export default function App() {
  return (
    <ParishProvider>
      <ParishShell />
    </ParishProvider>
  );
}
