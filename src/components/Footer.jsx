import React from 'react';
import { MapPin, Phone, Clock, Lock, ExternalLink } from 'lucide-react';
import { useParish } from '../context/ParishContext';
import { resolveAssetUrl } from '../lib/supabase';

export default function Footer({ onNavigate, onOpenAdmin }) {
  const { state } = useParish();
  const { parishInfo, schedules } = state;

  return (
    <footer className="bg-marian-dark text-white/90 border-t-4 border-gold mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Identidad con Escudo Oficial */}
        <div className="md:col-span-5 space-y-3.5">
          <div className="flex items-center gap-3.5">
            <div className="w-16 h-16 rounded-full overflow-hidden ring-2 ring-gold shadow-md bg-[#FDD043] shrink-0">
              <img
                src={resolveAssetUrl(parishInfo.logoImage || 'logo-sgm.jpg')}
                alt="Escudo Parroquia San Gregorio Magno"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-white">
                {parishInfo.name} – {parishInfo.locality}
              </h3>
              <p className="text-xs font-semibold text-[#FFE082]">{parishInfo.diocese}</p>
              <p className="text-xs text-white/70 mt-0.5">
                Santo Patrono: San Gregorio Magno (3 de septiembre)
              </p>
            </div>
          </div>

          <p className="text-sm text-white/80 leading-relaxed max-w-md">
            Guiada pastoralmente por el <strong className="text-white">{parishInfo.priest}</strong>.
            {` ${parishInfo.motto}.`}
          </p>

          <p className="text-xs text-white/60">
            Bosquejo navegable editable · Datos y horarios referenciales sujetos a confirmación
            parroquial.
          </p>
        </div>

        {/* Enlaces rápidos */}
        <div className="md:col-span-3 space-y-2.5">
          <h4 className="font-serif font-semibold text-[#FFE082] text-base">
            ✠ Secciones Parroquiales
          </h4>
          <ul className="space-y-1.5 text-sm text-white/85">
            {[
              { id: 'inicio', label: 'Inicio' },
              { id: 'horarios', label: 'Horarios y Santísimo' },
              { id: 'tramites', label: 'Sacramentos y Partidas' },
              { id: 'calendario', label: 'Calendario Parroquial' },
              { id: 'comunidad', label: 'Comunidad, Jóvenes y Buzón' },
              { id: 'obras', label: 'Obras y Apoyo' },
            ].map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate(item.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#FFE082] transition-colors"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Contacto real */}
        <div className="md:col-span-4 space-y-3 text-sm">
          <h4 className="font-serif font-semibold text-[#FFE082] text-base">
            ✠ Contacto y Despacho
          </h4>
          <div className="space-y-2 text-white/85">
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-gold shrink-0 mt-1" />
              <span>{parishInfo.address}</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-gold shrink-0" />
              <span>{parishInfo.phone}</span>
            </p>
            <p className="flex items-start gap-2">
              <Clock className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              <span>Despacho: {schedules.office}</span>
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-2.5">
            <a
              href={parishInfo.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold text-white transition-colors"
            >
              <span>{parishInfo.facebookLabel}</span>
              <ExternalLink className="w-3.5 h-3.5 text-gold" />
            </a>

            <button
              type="button"
              onClick={() => {
                onOpenAdmin();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-burgundy hover:bg-burgundy-dark border border-gold/45 text-xs font-semibold text-white transition-colors"
            >
              <Lock className="w-3.5 h-3.5 text-[#FFE082]" />
              Ingresar como Secretaría / Encargado
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
