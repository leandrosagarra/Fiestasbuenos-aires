import React from 'react';
import {
  Download,
  Share,
  PlusSquare,
  CheckCircle2,
  Smartphone,
  X,
  MoreVertical,
} from 'lucide-react';

interface PWAInstallModalProps {
  isOpen: boolean;
  onClose: () => void;
  isInstallable: boolean;
  onNativeInstall: () => Promise<boolean>;
}

export const PWAInstallModal: React.FC<PWAInstallModalProps> = ({
  isOpen,
  onClose,
  isInstallable,
  onNativeInstall,
}) => {
  if (!isOpen) return null;

  const handleDirectInstall = async () => {
    const installed = await onNativeInstall();
    if (installed) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pwa-install-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl bg-[#faf8f5] border border-[#e2dacb] shadow-2xl overflow-hidden text-stone-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-white border-b border-[#e8e1d5] px-6 py-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <img
              src="/pwa-192x192.png"
              alt="Ícono Fiestas Buenos Aires"
              className="w-12 h-12 rounded-2xl border border-amber-300 shadow-xs shrink-0 object-cover bg-white"
            />
            <div className="min-w-0">
              <h2
                id="pwa-install-modal-title"
                className="text-lg font-extrabold text-stone-900 leading-tight"
              >
                Instalar Fiestas Buenos Aires
              </h2>
              <p className="text-xs text-stone-500 mt-0.5">
                Descargala como web app en tu celular
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="p-2 rounded-xl text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          {isInstallable && (
            <div className="rounded-2xl bg-sky-50 border border-sky-200 p-4 flex flex-col gap-3">
              <div className="flex items-center gap-2 text-sky-900 font-bold text-sm">
                <Smartphone className="w-4 h-4 text-sky-700 shrink-0" />
                <span>Instalación directa disponible en este dispositivo</span>
              </div>
              <button
                type="button"
                onClick={handleDirectInstall}
                className="w-full py-2.5 px-4 rounded-xl bg-sky-700 hover:bg-sky-800 text-white font-bold text-sm shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
              >
                <Download className="w-4 h-4" />
                <span>Instalar App ahora</span>
              </button>
            </div>
          )}

          {/* Pasos para iPhone / iPad (Safari) */}
          <div className="rounded-2xl bg-white border border-[#e5decb] p-5 shadow-2xs">
            <h3 className="text-sm font-bold text-stone-900 mb-3.5 flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                <Share className="w-3.5 h-3.5" />
              </span>
              <span>Pasos para iPhone / iPad (Safari)</span>
            </h3>

            <ol className="space-y-3 text-sm text-stone-700 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <span className="font-bold text-sky-800 shrink-0">1.</span>
                <span>
                  Tocá el botón <strong className="font-semibold text-stone-900">Compartir</strong> en la barra inferior de Safari.
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <span className="font-bold text-sky-800 shrink-0">2.</span>
                <span>
                  Deslizá hacia abajo y elegí{' '}
                  <strong className="font-semibold text-stone-900 inline-flex items-center gap-1">
                    Agregar a inicio <PlusSquare className="w-3.5 h-3.5 inline text-sky-700" />
                  </strong>
                  .
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <span className="font-bold text-sky-800 shrink-0">3.</span>
                <span>
                  Tocá <strong className="font-semibold text-stone-900">Agregar</strong> arriba a la derecha y ya te queda instalada como app.
                </span>
              </li>
            </ol>
          </div>

          {/* Breve referencia para Android Chrome si no apareció el prompt nativo */}
          {!isInstallable && (
            <div className="rounded-2xl bg-stone-100/80 border border-stone-200 px-4 py-3 text-xs text-stone-600 flex items-start gap-2.5">
              <MoreVertical className="w-4 h-4 text-stone-500 shrink-0 mt-0.5" />
              <p>
                <strong className="font-semibold text-stone-800">En Android (Chrome):</strong> tocá el menú{' '}
                <strong className="font-semibold text-stone-800">⋮</strong> arriba a la derecha y elegí{' '}
                <strong className="font-semibold text-stone-800">Instalar aplicación</strong> o{' '}
                <strong className="font-semibold text-stone-800">Agregar a la pantalla principal</strong>.
              </p>
            </div>
          )}

          {/* Botón Entendido */}
          <button
            id="pwa-install-understood-button"
            type="button"
            onClick={onClose}
            className="w-full py-3 px-4 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-bold text-sm shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Entendido</span>
          </button>
        </div>
      </div>
    </div>
  );
};

interface PWAInstallBannerProps {
  isInstalled: boolean;
  isInstallable: boolean;
  isBannerDismissed: boolean;
  onDismiss: () => void;
  onOpenGuide: () => void;
  onNativeInstall: () => Promise<boolean>;
}

export const PWAInstallBanner: React.FC<PWAInstallBannerProps> = ({
  isInstalled,
  isInstallable,
  isBannerDismissed,
  onDismiss,
  onOpenGuide,
  onNativeInstall,
}) => {
  if (isInstalled || isBannerDismissed) {
    return null;
  }

  const handleInstallClick = async () => {
    if (isInstallable) {
      const accepted = await onNativeInstall();
      if (!accepted) {
        onOpenGuide();
      }
      return;
    }
    onOpenGuide();
  };

  return (
    <div className="fixed bottom-3 left-3 right-3 sm:left-auto sm:right-5 sm:bottom-5 sm:max-w-sm z-40 rounded-2xl bg-white/95 backdrop-blur-md border border-[#ded5c5] shadow-xl p-4 text-stone-900">
      <div className="flex items-start gap-3">
        <img
          src="/pwa-192x192.png"
          alt="Fiestas Buenos Aires"
          className="w-11 h-11 rounded-xl border border-amber-300 shrink-0 object-cover"
        />
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-extrabold text-stone-900 leading-snug">
            Instalar Fiestas Buenos Aires
          </h3>
          <p className="text-xs text-stone-600 mt-0.5 leading-relaxed">
            Descargala como web app en tu celular para acceder directo desde tu pantalla de inicio.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleInstallClick}
              className="px-3.5 py-1.5 rounded-xl bg-sky-700 hover:bg-sky-800 text-white text-xs font-bold shadow-2xs transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{isInstallable ? 'Instalar App' : 'Ver cómo instalar'}</span>
            </button>
            <button
              type="button"
              onClick={onDismiss}
              className="px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold transition-colors cursor-pointer"
            >
              Entendido
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
