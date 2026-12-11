import React, { useState } from 'react';
import {
  Hammer,
  Heart,
  Copy,
  Check,
  QrCode,
  Landmark,
  CheckCircle2,
  HandHeart,
  AlertCircle,
} from 'lucide-react';
import { useParish } from '../../context/ParishContext';

export default function WorksSupportView({ onNavigate, onOpenModal }) {
  const { state, notify } = useParish();
  const { worksProjects, donationChannels, workdays } = state;
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = (label, value) => {
    navigator.clipboard.writeText(value);
    setCopiedField(label);
    notify(`${label} copiado al portapapeles.`);
    setTimeout(() => setCopiedField(null), 2200);
  };

  const firstActiveWorkday = workdays.find((w) => w.active);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12">
      {/* Encabezado */}
      <div className="max-w-3xl space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-soft border border-gold/35 text-xs font-semibold text-gold-dark">
          <AlertCircle className="w-3.5 h-3.5" />
          <span>Proyectos y cuentas referenciales por confirmar con el Párroco</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-marian">
          Obras del Templo y Apoyo Solidario
        </h1>
        <p className="text-charcoal-muted text-base leading-relaxed">
          Nuestra parroquia se sostiene con el cariño, las manos voluntarias y la generosidad de
          las familias y jóvenes de Mangomarca. Aquí mostramos con transparencia en qué estamos
          trabajando.
        </p>
      </div>

      {/* Proyectos en curso con barra de progreso */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {worksProjects.map((proj) => (
          <div
            key={proj.id}
            className="bg-[#FFFDF7] rounded-3xl border border-ivory-border border-t-4 border-t-gold p-6 sm:p-8 shadow-card flex flex-col justify-between space-y-5"
          >
            <div className="space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-burgundy">
                  <Hammer className="w-4 h-4" />
                  {proj.tag}
                </span>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-olive-soft text-olive">
                  {proj.progressPercent}% avanzado
                </span>
              </div>

              <h2 className="font-serif text-2xl font-bold text-marian leading-snug">
                {proj.title}
              </h2>
              <p className="text-sm text-charcoal-muted leading-relaxed">{proj.summary}</p>

              {/* Barra visual */}
              <div className="bg-ivory rounded-2xl p-4 border border-ivory-border">
                <div className="flex justify-between text-xs font-semibold text-marian mb-1.5">
                  <span>{proj.goalLabel}</span>
                  <span>{proj.progressPercent}%</span>
                </div>
                <div className="h-2.5 rounded-full bg-ivory-border overflow-hidden">
                  <div
                    className="h-full bg-olive rounded-full"
                    style={{ width: `${proj.progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Lista de necesidades materiales / humanas */}
              <div className="space-y-2 pt-1">
                <p className="text-xs font-bold uppercase tracking-wider text-charcoal-subtle">
                  Cómo puedes sumar hoy:
                </p>
                <ul className="space-y-1.5">
                  {proj.needsList.map((need, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-charcoal">
                      <CheckCircle2 className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" />
                      <span>{need}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {firstActiveWorkday && (
              <div className="pt-3 border-t border-ivory-border flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs text-charcoal-muted">
                  ¿Prefieres apoyar con tu tiempo?
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onOpenModal({ type: 'workday', workday: firstActiveWorkday })
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-ivory-warm hover:bg-marian hover:text-white text-marian text-xs sm:text-sm font-semibold border border-ivory-border transition-colors"
                >
                  <HandHeart className="w-4 h-4 text-burgundy" />
                  Apuntarme a la jornada
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Canales de Aporte Económico (Yape / Plin / Banco / Presencial) */}
      <div className="bg-gradient-to-br from-marian to-marian-dark rounded-3xl p-6 sm:p-10 text-white shadow-warm">
        <div className="max-w-2xl space-y-2 mb-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#F5D487]">
            <Heart className="w-4 h-4" />
            Sostenimiento Parroquial
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold">
            Canales de Colaboración y Ofrenda
          </h2>
          <p className="text-sm sm:text-base text-ivory/85">
            Todo aporte, grande o pequeño, ayuda directamente al mantenimiento del templo y las
            obras de caridad en Mangomarca.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Yape / Plin */}
          <div className="bg-white text-charcoal rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-burgundy">
                  Billeteras Digitales
                </span>
                <h3 className="font-serif text-xl font-bold text-marian">Yape / Plin</h3>
              </div>
              <div className="w-11 h-11 rounded-xl bg-burgundy-soft text-burgundy flex items-center justify-center">
                <QrCode className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-ivory rounded-xl border border-dashed border-gold p-4 text-center space-y-1">
              <div className="text-xs text-charcoal-muted">Número oficial (Referencial)</div>
              <div className="font-serif text-2xl font-bold text-marian tracking-wide">
                {donationChannels.yapeNumber}
              </div>
              <div className="text-[11px] text-charcoal-subtle">
                Espacio listo para colocar el código QR oficial de la parroquia
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleCopy('Número Yape/Plin', donationChannels.yapeNumber)}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-marian text-white text-xs sm:text-sm font-semibold hover:bg-marian-light transition-colors"
            >
              {copiedField === 'Número Yape/Plin' ? (
                <>
                  <Check className="w-4 h-4 text-gold" /> Copiado
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-gold" /> Copiar número
                </>
              )}
            </button>
          </div>

          {/* Transferencia Bancaria */}
          <div className="bg-white text-charcoal rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-marian">
                  Transferencia
                </span>
                <h3 className="font-serif text-xl font-bold text-marian">Cuenta Bancaria</h3>
              </div>
              <div className="w-11 h-11 rounded-xl bg-marian-soft text-marian flex items-center justify-center">
                <Landmark className="w-6 h-6" />
              </div>
            </div>

            <div className="space-y-2 text-xs sm:text-sm">
              <div>
                <span className="text-charcoal-muted block text-xs">Banco:</span>
                <strong className="text-charcoal">{donationChannels.bankName}</strong>
              </div>
              <div className="bg-ivory rounded-xl p-2.5 border border-ivory-border flex items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] text-charcoal-muted block">Cuenta Soles:</span>
                  <strong className="font-mono text-xs sm:text-sm text-marian">
                    {donationChannels.accountNumber}
                  </strong>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('Cuenta BCP', donationChannels.accountNumber)}
                  className="p-1.5 rounded-lg hover:bg-ivory-warm text-marian"
                  title="Copiar cuenta"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
              <div className="bg-ivory rounded-xl p-2.5 border border-ivory-border flex items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] text-charcoal-muted block">CCI Interbancario:</span>
                  <strong className="font-mono text-xs text-marian">
                    {donationChannels.cciNumber}
                  </strong>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('CCI', donationChannels.cciNumber)}
                  className="p-1.5 rounded-lg hover:bg-ivory-warm text-marian"
                  title="Copiar CCI"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Donación en Especie o Víveres */}
          <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#F5D487]">
                Donación Presencial
              </span>
              <h3 className="font-serif text-xl font-bold text-white">
                Materiales, Víveres o Servicio Profesional
              </h3>
              <p className="text-sm text-ivory/85 leading-relaxed">
                También puedes traer víveres o materiales directamente al Despacho Parroquial
                (Lunes a viernes, 5:00 – 7:00 p. m.) o coordinar por el Buzón si deseas donar
                pintura, plantas o apoyo técnico.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('comunidad', 'buzon')}
              className="w-full py-2.5 px-4 rounded-xl bg-gold text-marian-dark font-bold text-xs sm:text-sm hover:bg-[#d5aa50] transition-colors"
            >
              Coordinar entrega por el Buzón
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
