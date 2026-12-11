import React, { useState } from 'react';
import {
  MapPin,
  Lock,
  Menu,
  X,
  Clock,
  Sparkles,
  Type,
} from 'lucide-react';
import { useParish } from '../context/ParishContext';
import { resolveAssetUrl } from '../lib/supabase';

const NAV_ITEMS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'horarios', label: 'Horarios' },
  { id: 'tramites', label: 'Sacramentos y Trámites' },
  { id: 'calendario', label: 'Calendario' },
  { id: 'comunidad', label: 'Comunidad' },
  { id: 'obras', label: 'Obras y Apoyo' },
];

export default function Header({ activeSection, onNavigate, isAdminOpen, onToggleAdmin }) {
  const { state, isSupabaseConfigured, authUser, largeFont, setLargeFont } = useParish();
  const { liveStatus, parishInfo } = state;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const showPendingBadge = !isSupabaseConfigured || Boolean(authUser);
  const pendingCount = showPendingBadge
    ? state.certificateRequests.filter((i) => i.status === 'Pendiente').length +
      state.priestAppointments.filter((i) => i.status === 'Pendiente').length +
      state.mailboxMessages.filter((i) => i.status === 'Pendiente').length
    : 0;

  const handleNav = (id) => {
    onNavigate(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 shadow-md">
      {/* 1. BARRA SUPERIOR DISCRETA DE ESTADO EN VIVO (Azul litúrgico con filete dorado) */}
      <div className="bg-marian-dark text-white border-b-2 border-gold text-xs sm:text-[13px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-y-1.5 gap-x-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            {/* Estado del Templo */}
            <span className="inline-flex items-center gap-1.5 font-medium">
              <span
                className={`w-2 h-2 rounded-full ${
                  liveStatus.templeOpen ? 'bg-[#4ADE80]' : 'bg-white/40'
                }`}
              />
              <span>
                Templo:{' '}
                <strong className={liveStatus.templeOpen ? 'text-white' : 'text-white/70'}>
                  {liveStatus.templeOpen ? 'Abierto' : 'Cerrado'}
                </strong>
              </span>
            </span>

            <span className="text-gold/45 hidden sm:inline">✦</span>

            {/* Estado Capilla del Santísimo */}
            <span className="inline-flex items-center gap-1.5 font-medium">
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  liveStatus.santisimoOpen
                    ? 'bg-gold santisimo-pulse'
                    : 'bg-white/35'
                }`}
              />
              <span>
                Capilla del Santísimo:{' '}
                <strong className={liveStatus.santisimoOpen ? 'text-[#FFE082]' : 'text-white/70'}>
                  {liveStatus.santisimoOpen ? 'Abierta / Expuesto' : 'Cerrada'}
                </strong>
              </span>
            </span>

            <span className="text-gold/45 hidden md:inline">✦</span>

            {/* Despacho Parroquial */}
            <span className="inline-flex items-center gap-1.5 text-white/90">
              <Clock className="w-3.5 h-3.5 text-gold shrink-0" />
              <span>
                Despacho: <strong className="text-white">{liveStatus.officeHoursShort}</strong>
              </span>
              {liveStatus.officeOpen && (
                <span className="ml-1 px-1.5 py-0.5 text-[11px] rounded bg-olive text-white font-semibold">
                  Atendiendo
                </span>
              )}
            </span>
          </div>

          {/* Utilidades discretas: Cómo llegar + Tamaño de letra A+ */}
          <div className="flex items-center gap-3 ml-auto">
            <a
              href={parishInfo.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-white/90 hover:text-[#FFE082] transition-colors"
              title="Ver ubicación en Google Maps"
            >
              <MapPin className="w-3.5 h-3.5 text-gold" />
              <span className="hidden sm:inline">Av. Las Lomas 1590</span>
              <span className="sm:hidden">Mapa</span>
            </a>

            <button
              type="button"
              onClick={() => setLargeFont(!largeFont)}
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border text-xs font-semibold transition-colors ${
                largeFont
                  ? 'bg-gold text-marian-dark border-gold'
                  : 'border-white/30 text-white hover:border-gold hover:text-[#FFE082]'
              }`}
              title="Alternar tamaño de lectura cómodo"
            >
              <Type className="w-3 h-3" />
              <span>{largeFont ? 'Texto Normal' : 'A+'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. MENÚ PRINCIPAL CON LOGO OFICIAL DE SAN GREGORIO MAGNO Y LÍNEA AZUL ESTRUCTURAL */}
      <div className="bg-[#FFFDF6]/95 backdrop-blur-md border-b-2 border-marian/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 min-h-[4.75rem] py-2.5 flex items-center justify-between gap-3">
          {/* Identidad Parroquial con Logo Real */}
          <button
            type="button"
            onClick={() => handleNav('inicio')}
            className="flex items-center gap-3 text-left group shrink-0"
          >
            <div className="w-12 h-12 xl:w-[52px] xl:h-[52px] rounded-full overflow-hidden ring-2 ring-gold shadow-sm bg-[#FDD043] shrink-0 group-hover:scale-105 transition-transform">
              <img
                src={resolveAssetUrl(parishInfo.logoImage || 'logo-sgm.jpg')}
                alt="Escudo Parroquia San Gregorio Magno - Mangomarca"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="font-serif font-bold text-marian text-[15px] xl:text-[17px] leading-tight whitespace-nowrap">
                {parishInfo.name}
              </div>
              <div className="text-xs text-charcoal-muted flex items-center gap-1.5 whitespace-nowrap">
                <span className="font-bold text-burgundy">{parishInfo.locality}</span>
                <span className="text-gold-dark">·</span>
                <span className="hidden xl:inline">{parishInfo.diocese}</span>
                <span className="xl:hidden">Diócesis de Chosica</span>
              </div>
            </div>
          </button>

          {/* Navegación Desktop (6 ítems exactos) */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1" aria-label="Menú principal">
            {NAV_ITEMS.map((item) => {
              const active = !isAdminOpen && activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`px-2.5 xl:px-3.5 py-2 rounded-lg text-[13px] xl:text-sm font-semibold whitespace-nowrap transition-all ${
                    active
                      ? 'bg-burgundy text-white shadow-sm'
                      : 'text-charcoal hover:bg-ivory-warm hover:text-burgundy'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Botón discreto Acceso Parroquial + Menú Móvil */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleAdmin}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs xl:text-[13px] font-semibold whitespace-nowrap border transition-all ${
                isAdminOpen
                  ? 'bg-marian text-white border-marian shadow-sm'
                  : 'bg-ivory-card text-marian border-marian/30 hover:border-marian hover:bg-marian-soft'
              }`}
              title="Abrir Panel Parroquial de demostración"
            >
              <Lock className="w-3.5 h-3.5 text-burgundy shrink-0" />
              <span className="hidden sm:inline">
                {isAdminOpen ? 'Volver a Web Pública' : 'Acceso Parroquial'}
              </span>
              <span className="sm:hidden">{isAdminOpen ? 'Salir' : 'Panel'}</span>
              {!isAdminOpen && pendingCount > 0 && (
                <span className="ml-0.5 px-1.5 py-0.5 rounded-full bg-burgundy text-white text-[11px]">
                  {pendingCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg border border-ivory-border bg-ivory-card text-marian hover:bg-ivory-warm"
              aria-label="Abrir menú"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Menú Desplegable Móvil */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-ivory-border bg-[#FFFDF6] px-4 py-3 space-y-1.5 shadow-lg">
            {NAV_ITEMS.map((item) => {
              const active = !isAdminOpen && activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                    active
                      ? 'bg-burgundy text-white'
                      : 'text-charcoal hover:bg-ivory-warm'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="pt-2 border-t border-ivory-border flex items-center justify-between text-xs text-charcoal-muted px-2">
              <span className="inline-flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-burgundy" />
                Párroco: {parishInfo.priest}
              </span>
              <span>Tel: {parishInfo.phone}</span>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
