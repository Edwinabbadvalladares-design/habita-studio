"use client";

import React, { useState, useEffect, useRef } from "react";
import { ImagePlus, Save, Trash2, X } from "lucide-react";
import { COMMON_ZONES, SERVICE_TITLES } from "@/lib/catalog";
import {
  ClientRecord,
  ClientStatus,
  compressImageFile,
  createId,
  ReferenceImage,
  STATUS_META,
} from "@/lib/clientsDb";

interface ClientModalProps {
  open: boolean;
  initial: ClientRecord | null;
  onClose: () => void;
  onSave: (record: ClientRecord) => Promise<void>;
}

export function ClientModal({ open, initial, onClose, onSave }: ClientModalProps) {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [areaM2, setAreaM2] = useState("");
  const [status, setStatus] = useState<ClientStatus>("cotizacion");
  const [services, setServices] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  const [images, setImages] = useState<ReferenceImage[]>([]);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    if (initial) {
      setName(initial.name);
      setPhone(initial.phone);
      setAddress(initial.address);
      setAreaM2(initial.areaM2);
      setStatus(initial.status);
      setServices(initial.services);
      setNotes(initial.notes);
      setImages(initial.images);
    } else {
      setName("");
      setPhone("");
      setAddress("");
      setAreaM2("");
      setStatus("cotizacion");
      setServices([]);
      setNotes("");
      setImages([]);
    }
    setErrorMsg(null);
  }, [open, initial]);

  if (!open) return null;

  const toggleService = (title: string) => {
    setServices((prev) =>
      prev.includes(title) ? prev.filter((s) => s !== title) : [...prev, title]
    );
  };

  const handleFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    setUploading(true);
    setErrorMsg(null);
    try {
      const added: ReferenceImage[] = [];
      for (const file of files.slice(0, 8)) {
        const dataUrl = await compressImageFile(file);
        added.push({
          id: createId("img"),
          dataUrl,
          caption: file.name.replace(/\.[^.]+$/, ""),
          addedAt: new Date().toISOString(),
        });
      }
      setImages((prev) => [...prev, ...added]);
    } catch {
      setErrorMsg("Error al procesar una imagen. Prueba con JPG o PNG.");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const updateCaption = (id: string, caption: string) => {
    setImages((prev) => prev.map((img) => (img.id === id ? { ...img, caption } : img)));
  };

  const removeImage = (id: string) => {
    setImages((prev) => prev.filter((img) => img.id !== id));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !address.trim()) {
      setErrorMsg("Nombre, teléfono y dirección son obligatorios.");
      return;
    }
    setSaving(true);
    setErrorMsg(null);
    try {
      const now = new Date().toISOString();
      const record: ClientRecord = {
        id: initial?.id ?? createId("cli"),
        name: name.trim(),
        phone: phone.trim(),
        address: address.trim(),
        services: services.length > 0 ? services : ["Remodelaciones en General"],
        areaM2: areaM2.trim(),
        status,
        notes: notes.trim(),
        source: initial?.source ?? "manual",
        images,
        createdAt: initial?.createdAt ?? now,
        updatedAt: now,
      };
      await onSave(record);
      onClose();
    } catch {
      setErrorMsg("No se pudo guardar el cliente.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-label={initial ? "Editar cliente" : "Nuevo cliente"}
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-white border border-stone-200 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200 bg-[#FAF9F6]">
          <div>
            <h2 className="font-display text-xl font-medium text-zinc-900">
              {initial ? "Editar Cliente" : "Nuevo Cliente"}
            </h2>
            <p className="text-xs text-zinc-500">
              Registra datos de contacto, dirección y fotos de referencia del trabajo.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar modal"
            className="rounded-full p-2 text-zinc-500 hover:bg-stone-200/70 transition cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="cli-name" className="block text-xs font-medium text-zinc-700 mb-1">
                Nombre completo *
              </label>
              <input
                id="cli-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej. Mario Hernández"
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-zinc-900 focus:border-[#A67C52] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="cli-phone" className="block text-xs font-medium text-zinc-700 mb-1">
                Teléfono / WhatsApp *
              </label>
              <input
                id="cli-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Ej. +503 7555-0199"
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-zinc-900 focus:border-[#A67C52] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label htmlFor="cli-address" className="block text-xs font-medium text-zinc-700 mb-1">
                Dirección completa *
              </label>
              <input
                id="cli-address"
                type="text"
                required
                list="cli-zones"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Ej. Col. San Benito, Calle La Reforma #24, San Salvador"
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-zinc-900 focus:border-[#A67C52] focus:outline-none"
              />
              <datalist id="cli-zones">
                {COMMON_ZONES.map((z) => (
                  <option key={z} value={z} />
                ))}
              </datalist>
            </div>
            <div>
              <label htmlFor="cli-area" className="block text-xs font-medium text-zinc-700 mb-1">
                Área (m²)
              </label>
              <input
                id="cli-area"
                type="text"
                value={areaM2}
                onChange={(e) => setAreaM2(e.target.value)}
                placeholder="Ej. 50"
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-zinc-900 focus:border-[#A67C52] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <span className="block text-xs font-medium text-zinc-700 mb-1.5">Estado</span>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(STATUS_META) as ClientStatus[]).map((st) => {
                const active = status === st;
                return (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatus(st)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium border transition cursor-pointer ${
                      active
                        ? "bg-zinc-900 text-white border-zinc-900"
                        : "bg-[#FAF9F6] text-zinc-700 border-stone-300 hover:border-zinc-500"
                    }`}
                  >
                    {STATUS_META[st].label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span className="block text-xs font-medium text-zinc-700 mb-1.5">
              Servicios solicitados
            </span>
            <div className="flex flex-wrap gap-1.5">
              {SERVICE_TITLES.map((title) => {
                const active = services.includes(title);
                return (
                  <button
                    key={title}
                    type="button"
                    onClick={() => toggleService(title)}
                    className={`rounded-full px-3 py-1 text-xs font-medium border transition cursor-pointer ${
                      active
                        ? "bg-[#8C6239] text-white border-[#8C6239]"
                        : "bg-[#FAF9F6] text-zinc-700 border-stone-300 hover:border-zinc-500"
                    }`}
                  >
                    {title}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor="cli-notes" className="block text-xs font-medium text-zinc-700 mb-1">
              Notas del proyecto
            </label>
            <textarea
              id="cli-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Medidas, acabados elegidos, presupuesto en USD, fechas acordadas..."
              className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-zinc-900 focus:border-[#A67C52] focus:outline-none"
            />
          </div>

          {/* Imágenes de referencia del trabajo */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-zinc-700">
                Imágenes de referencia del trabajo ({images.length})
              </span>
              <label className="inline-flex items-center gap-1.5 rounded-full bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-zinc-800 transition cursor-pointer">
                <ImagePlus className="h-3.5 w-3.5" />
                {uploading ? "Procesando..." : "Subir imágenes"}
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFiles}
                  className="hidden"
                  data-testid="client-modal-photo-input"
                />
              </label>
            </div>

            {images.length === 0 ? (
              <div className="rounded-xl border border-dashed border-stone-300 bg-[#FAF9F6] p-4 text-center text-xs text-zinc-500">
                Aún no hay fotos adjuntas. Sube fotos del sitio actual, avances o referencias de diseño.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {images.map((img) => (
                  <div
                    key={img.id}
                    className="flex items-center gap-3 rounded-xl border border-stone-200 bg-[#FAF9F6] p-2"
                  >
                    <img
                      src={img.dataUrl}
                      alt={img.caption || "Foto de referencia"}
                      className="h-16 w-16 rounded-lg object-cover shrink-0 border border-stone-200"
                    />
                    <div className="flex-1 min-w-0">
                      <input
                        type="text"
                        value={img.caption}
                        onChange={(e) => updateCaption(img.id, e.target.value)}
                        placeholder="Descripción de la foto..."
                        className="w-full rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs text-zinc-900 focus:border-[#A67C52] focus:outline-none"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => removeImage(img.id)}
                      aria-label="Eliminar imagen"
                      className="rounded-lg p-1.5 text-zinc-500 hover:bg-red-50 hover:text-red-600 transition cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {errorMsg && (
            <p className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2 text-xs font-medium text-red-700">
              {errorMsg}
            </p>
          )}

          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-stone-200">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-stone-300 px-4 py-2 text-sm text-zinc-700 hover:bg-stone-100 transition cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={saving || uploading}
              data-testid="client-modal-save-btn"
              className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-5 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-60 transition cursor-pointer"
            >
              <Save className="h-4 w-4" />
              {saving ? "Guardando..." : "Guardar Cliente"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
