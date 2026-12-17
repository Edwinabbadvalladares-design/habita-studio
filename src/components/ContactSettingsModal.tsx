"use client";

import React, { useState, useEffect } from "react";
import { X, RotateCcw, Save } from "lucide-react";
import {
  ContactConfig,
  loadContactConfig,
  resetContactConfig,
  saveContactConfig,
} from "@/lib/config";

interface ContactSettingsModalProps {
  open: boolean;
  onClose: () => void;
}

export function ContactSettingsModal({ open, onClose }: ContactSettingsModalProps) {
  const [form, setForm] = useState<ContactConfig>(() => loadContactConfig());
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (open) {
      setForm(loadContactConfig());
      setSavedNotice(false);
    }
  }, [open]);

  if (!open) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    saveContactConfig(form);
    setSavedNotice(true);
    setTimeout(() => {
      onClose();
    }, 550);
  };

  const handleReset = () => {
    const def = resetContactConfig();
    setForm(def);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Configuración de contacto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl bg-white border border-stone-200 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200 bg-[#FAF9F6]">
          <div>
            <h2 className="font-display text-lg font-medium text-zinc-900">
              Configuración de Contacto y Redes
            </h2>
            <p className="text-xs text-zinc-500">
              Actualiza el WhatsApp y redes de Habita Studio en tiempo real.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="rounded-full p-2 text-zinc-500 hover:bg-stone-200/70 transition cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSave} className="p-6 space-y-4 overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1">
                WhatsApp (solo números con código país)
              </label>
              <input
                type="text"
                value={form.whatsappNumber}
                onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
                placeholder="50370000000"
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-zinc-900 focus:border-[#A67C52] focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1">
                Teléfono visible en la web
              </label>
              <input
                type="text"
                value={form.whatsappDisplay}
                onChange={(e) => setForm({ ...form, whatsappDisplay: e.target.value })}
                placeholder="+503 7000-0000"
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-zinc-900 focus:border-[#A67C52] focus:outline-none"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1">
                Correo electrónico
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-zinc-900 focus:border-[#A67C52] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1">
                Horario de atención
              </label>
              <input
                type="text"
                value={form.hours}
                onChange={(e) => setForm({ ...form, hours: e.target.value })}
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-zinc-900 focus:border-[#A67C52] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1">
                Instagram (@usuario)
              </label>
              <input
                type="text"
                value={form.instagramHandle}
                onChange={(e) => setForm({ ...form, instagramHandle: e.target.value })}
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-zinc-900 focus:border-[#A67C52] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1">
                URL de Instagram
              </label>
              <input
                type="url"
                value={form.instagramUrl}
                onChange={(e) => setForm({ ...form, instagramUrl: e.target.value })}
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-zinc-900 focus:border-[#A67C52] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1">
                Facebook (nombre)
              </label>
              <input
                type="text"
                value={form.facebookHandle}
                onChange={(e) => setForm({ ...form, facebookHandle: e.target.value })}
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-zinc-900 focus:border-[#A67C52] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1">
                URL de Facebook
              </label>
              <input
                type="url"
                value={form.facebookUrl}
                onChange={(e) => setForm({ ...form, facebookUrl: e.target.value })}
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-zinc-900 focus:border-[#A67C52] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1">
                TikTok (@usuario)
              </label>
              <input
                type="text"
                value={form.tiktokHandle}
                onChange={(e) => setForm({ ...form, tiktokHandle: e.target.value })}
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-zinc-900 focus:border-[#A67C52] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1">
                URL de TikTok
              </label>
              <input
                type="url"
                value={form.tiktokUrl}
                onChange={(e) => setForm({ ...form, tiktokUrl: e.target.value })}
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-zinc-900 focus:border-[#A67C52] focus:outline-none"
              />
            </div>
          </div>

          {savedNotice && (
            <p className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2 text-xs font-medium text-emerald-800">
              Cambios guardados y aplicados en todo el sitio.
            </p>
          )}

          <div className="flex items-center justify-between pt-3 border-t border-stone-200">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-900 transition cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Restaurar valores base
            </button>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-stone-300 px-4 py-2 text-sm text-zinc-700 hover:bg-stone-100 transition cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 transition cursor-pointer"
              >
                <Save className="h-4 w-4" />
                Guardar
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
