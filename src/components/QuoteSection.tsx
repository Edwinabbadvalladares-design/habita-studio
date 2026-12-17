"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  ImagePlus,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  Settings,
  Trash2,
  Users,
} from "lucide-react";
import { COMMON_ZONES, SERVICE_TITLES } from "@/lib/catalog";
import { buildWhatsAppUrl } from "@/lib/config";
import { useContactConfig } from "@/lib/useContactConfig";
import {
  compressImageFile,
  createId,
  ReferenceImage,
  upsertClient,
} from "@/lib/clientsDb";

interface QuoteSectionProps {
  selectedServices: string[];
  onSelectedServicesChange: (next: string[]) => void;
  onOpenSettings: () => void;
}

export function QuoteSection({
  selectedServices,
  onSelectedServicesChange,
  onOpenSettings,
}: QuoteSectionProps) {
  const config = useContactConfig();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [areaM2, setAreaM2] = useState("");
  const [notes, setNotes] = useState("");
  const [photos, setPhotos] = useState<ReferenceImage[]>([]);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{
    name: string;
    whatsappHref: string;
    photoCount: number;
  } | null>(null);

  const toggleService = (title: string) => {
    if (selectedServices.includes(title)) {
      onSelectedServicesChange(selectedServices.filter((s) => s !== title));
    } else {
      onSelectedServicesChange([...selectedServices, title]);
    }
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    setUploading(true);
    setErrorMsg(null);
    try {
      const added: ReferenceImage[] = [];
      for (const file of files.slice(0, 6)) {
        const dataUrl = await compressImageFile(file);
        added.push({
          id: createId("img"),
          dataUrl,
          caption: file.name.replace(/\.[^.]+$/, ""),
          addedAt: new Date().toISOString(),
        });
      }
      setPhotos((prev) => [...prev, ...added].slice(0, 8));
    } catch {
      setErrorMsg("No pudimos procesar una de las imágenes. Intenta con JPG o PNG.");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const removePhoto = (id: string) => {
    setPhotos((prev) => prev.filter((p) => p.id !== id));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedAddress = address.trim();

    if (!trimmedName || !trimmedPhone || !trimmedAddress) {
      setErrorMsg("Por favor completa tu nombre, teléfono y dirección o zona.");
      return;
    }

    const servicesToSave =
      selectedServices.length > 0 ? selectedServices : ["Remodelaciones en General"];

    setSubmitting(true);
    try {
      const now = new Date().toISOString();
      await upsertClient({
        id: createId("cli"),
        name: trimmedName,
        phone: trimmedPhone,
        address: trimmedAddress,
        services: servicesToSave,
        areaM2: areaM2.trim(),
        status: "cotizacion",
        notes: notes.trim() || "Solicitud de cotización enviada desde el sitio web.",
        source: "web_quote",
        images: photos,
        createdAt: now,
        updatedAt: now,
      });

      const waLines = [
        `Hola Habita Studio, solicito una cotización:`,
        `• Nombre: ${trimmedName}`,
        `• Teléfono: ${trimmedPhone}`,
        `• Dirección / Zona: ${trimmedAddress}`,
        `• Servicios: ${servicesToSave.join(", ")}`,
        areaM2.trim() ? `• Área aproximada: ${areaM2.trim()} m²` : null,
        notes.trim() ? `• Detalles: ${notes.trim()}` : null,
        photos.length > 0
          ? `• Adjunté ${photos.length} foto(s) de referencia en el formulario web.`
          : null,
      ]
        .filter(Boolean)
        .join("\n");

      const whatsappHref = buildWhatsAppUrl(config.whatsappNumber, waLines);
      setSubmitted({
        name: trimmedName,
        whatsappHref,
        photoCount: photos.length,
      });

      setName("");
      setPhone("");
      setAddress("");
      setAreaM2("");
      setNotes("");
      setPhotos([]);
      onSelectedServicesChange([]);
    } catch {
      setErrorMsg("Ocurrió un error al guardar tu solicitud. Por favor intenta de nuevo.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="cotizar" className="py-20 sm:py-24 bg-[#F3F1EC] border-t border-stone-200/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Columna izquierda: Contacto directo y redes */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6239]">
                Cotización sin compromiso
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-normal text-zinc-900 tracking-tight">
                Cuéntanos sobre tu espacio
              </h2>
              <p className="mt-3 text-base text-zinc-600 leading-relaxed">
                Envíanos los detalles de tu proyecto y, si lo deseas, fotos de referencia del
                área. Preparamos tu presupuesto detallado en USD y coordinamos visita técnica.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-stone-200 p-6 space-y-4 shadow-xs">
              <div className="flex items-start gap-3.5">
                <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-700">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                    WhatsApp Directo
                  </p>
                  <a
                    href={buildWhatsAppUrl(
                      config.whatsappNumber,
                      "Hola Habita Studio, quisiera cotizar un proyecto."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-semibold text-zinc-900 hover:text-emerald-700 transition"
                  >
                    {config.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="rounded-xl bg-stone-100 p-2.5 text-zinc-700">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                    Correo electrónico
                  </p>
                  <a
                    href={`mailto:${config.email}`}
                    className="text-sm font-medium text-zinc-900 hover:text-[#8C6239] transition"
                  >
                    {config.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="rounded-xl bg-stone-100 p-2.5 text-zinc-700">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                    Cobertura
                  </p>
                  <p className="text-sm text-zinc-800">{config.location}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="rounded-xl bg-stone-100 p-2.5 text-zinc-700">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                    Horario
                  </p>
                  <p className="text-sm text-zinc-800">{config.hours}</p>
                </div>
              </div>

              <div className="pt-3 border-t border-stone-200">
                <p className="text-xs font-medium uppercase tracking-wider text-zinc-500 mb-3">
                  Síguenos en redes sociales
                </p>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={config.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-[#FAF9F6] px-3.5 py-1.5 text-xs font-medium text-zinc-800 hover:border-zinc-900 hover:bg-zinc-900 hover:text-white transition"
                  >
                    Instagram · {config.instagramHandle}
                  </a>
                  <a
                    href={config.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-[#FAF9F6] px-3.5 py-1.5 text-xs font-medium text-zinc-800 hover:border-zinc-900 hover:bg-zinc-900 hover:text-white transition"
                  >
                    Facebook · {config.facebookHandle}
                  </a>
                  <a
                    href={config.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-[#FAF9F6] px-3.5 py-1.5 text-xs font-medium text-zinc-800 hover:border-zinc-900 hover:bg-zinc-900 hover:text-white transition"
                  >
                    TikTok · {config.tiktokHandle}
                  </a>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between text-xs text-zinc-500">
                <span>¿Eres administrador del estudio?</span>
                <button
                  type="button"
                  onClick={onOpenSettings}
                  className="inline-flex items-center gap-1 font-medium text-zinc-700 hover:text-[#8C6239] transition cursor-pointer"
                >
                  <Settings className="h-3.5 w-3.5" />
                  Editar contacto
                </button>
              </div>
            </div>
          </div>

          {/* Columna derecha: Formulario de Cotización */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white border border-stone-200 p-6 sm:p-8 shadow-sm">
              {submitted ? (
                <div className="py-6 text-center space-y-5" data-testid="quote-confirmation">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-medium text-zinc-900">
                      ¡Gracias, {submitted.name}!
                    </h3>
                    <p className="text-sm text-zinc-600 max-w-md mx-auto">
                      Tu solicitud de cotización
                      {submitted.photoCount > 0
                        ? ` y ${submitted.photoCount} foto(s) de referencia fueron guardadas`
                        : " fue guardada"}{" "}
                      en nuestra base de clientes. Puedes continuar ahora mismo por WhatsApp para
                      atención inmediata.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <a
                      href={submitted.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="quote-whatsapp-link"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#16A34A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#15803D] transition"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Enviar Cotización por WhatsApp
                    </a>
                    <Link
                      href="/clientes"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-stone-300 px-5 py-3 text-sm font-medium text-zinc-800 hover:bg-stone-100 transition"
                    >
                      <Users className="h-4 w-4" />
                      Ver en Base de Clientes
                    </Link>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="text-xs font-medium text-zinc-500 hover:text-zinc-900 underline underline-offset-4 cursor-pointer"
                  >
                    Enviar otra solicitud de cotización
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" data-testid="quote-form">
                  <div>
                    <h3 className="font-display text-2xl font-normal text-zinc-900">
                      Solicitar Cotización
                    </h3>
                    <p className="text-xs text-zinc-500 mt-1">
                      Completa los datos de tu proyecto. Guardaremos tu ficha y prepararemos tu
                      mensaje directo a WhatsApp.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="quote-name" className="block text-xs font-medium text-zinc-700 mb-1.5">
                        Nombre completo *
                      </label>
                      <input
                        id="quote-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ej. Carlos Mendoza"
                        className="w-full rounded-xl border border-stone-300 bg-[#FAF9F6] px-4 py-2.5 text-sm text-zinc-900 focus:border-[#A67C52] focus:bg-white focus:outline-none transition"
                      />
                    </div>
                    <div>
                      <label htmlFor="quote-phone" className="block text-xs font-medium text-zinc-700 mb-1.5">
                        Teléfono / WhatsApp *
                      </label>
                      <input
                        id="quote-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Ej. +503 7890-1234"
                        className="w-full rounded-xl border border-stone-300 bg-[#FAF9F6] px-4 py-2.5 text-sm text-zinc-900 focus:border-[#A67C52] focus:bg-white focus:outline-none transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2">
                      <label htmlFor="quote-address" className="block text-xs font-medium text-zinc-700 mb-1.5">
                        Dirección / Zona *
                      </label>
                      <input
                        id="quote-address"
                        type="text"
                        required
                        list="habita-zones"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Ej. Col. Escalón, San Salvador"
                        className="w-full rounded-xl border border-stone-300 bg-[#FAF9F6] px-4 py-2.5 text-sm text-zinc-900 focus:border-[#A67C52] focus:bg-white focus:outline-none transition"
                      />
                      <datalist id="habita-zones">
                        {COMMON_ZONES.map((z) => (
                          <option key={z} value={z} />
                        ))}
                      </datalist>
                    </div>
                    <div>
                      <label htmlFor="quote-area" className="block text-xs font-medium text-zinc-700 mb-1.5">
                        Área aprox. (m²)
                      </label>
                      <input
                        id="quote-area"
                        type="text"
                        value={areaM2}
                        onChange={(e) => setAreaM2(e.target.value)}
                        placeholder="Ej. 45"
                        className="w-full rounded-xl border border-stone-300 bg-[#FAF9F6] px-4 py-2.5 text-sm text-zinc-900 focus:border-[#A67C52] focus:bg-white focus:outline-none transition"
                      />
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-medium text-zinc-700 mb-2">
                      Servicios de interés (puedes elegir varios)
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {SERVICE_TITLES.map((title) => {
                        const active = selectedServices.includes(title);
                        return (
                          <button
                            key={title}
                            type="button"
                            onClick={() => toggleService(title)}
                            className={`rounded-full px-3.5 py-1.5 text-xs font-medium border transition cursor-pointer ${
                              active
                                ? "bg-zinc-900 text-white border-zinc-900"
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
                    <label htmlFor="quote-notes" className="block text-xs font-medium text-zinc-700 mb-1.5">
                      Descripción del proyecto
                    </label>
                    <textarea
                      id="quote-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Cuéntanos qué deseas remodelar, materiales preferidos o fecha tentativa..."
                      className="w-full rounded-xl border border-stone-300 bg-[#FAF9F6] px-4 py-2.5 text-sm text-zinc-900 focus:border-[#A67C52] focus:bg-white focus:outline-none transition"
                    />
                  </div>

                  {/* Carga opcional de fotos de referencia */}
                  <div>
                    <span className="block text-xs font-medium text-zinc-700 mb-1.5">
                      Fotos del espacio o referencias (opcional)
                    </span>
                    <div className="rounded-2xl border border-dashed border-stone-300 bg-[#FAF9F6] p-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <p className="text-xs text-zinc-600">
                          Sube imágenes de tu espacio actual o estilos de referencia (JPG/PNG).
                        </p>
                        <label className="inline-flex items-center gap-1.5 rounded-full bg-white border border-stone-300 px-3.5 py-1.5 text-xs font-medium text-zinc-800 hover:border-zinc-900 transition cursor-pointer">
                          <ImagePlus className="h-3.5 w-3.5" />
                          {uploading ? "Procesando..." : "Adjuntar fotos"}
                          <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={handlePhotoUpload}
                            className="hidden"
                            data-testid="quote-photo-input"
                          />
                        </label>
                      </div>

                      {photos.length > 0 && (
                        <div className="mt-3 grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                          {photos.map((photo) => (
                            <div
                              key={photo.id}
                              className="relative group rounded-xl overflow-hidden border border-stone-200 bg-white aspect-square"
                            >
                              <img
                                src={photo.dataUrl}
                                alt={photo.caption}
                                className="h-full w-full object-cover"
                              />
                              <button
                                type="button"
                                onClick={() => removePhoto(photo.id)}
                                aria-label="Eliminar foto"
                                className="absolute top-1.5 right-1.5 rounded-full bg-black/70 p-1 text-white opacity-90 hover:bg-red-600 transition cursor-pointer"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {errorMsg && (
                    <p className="rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs font-medium text-red-700">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting || uploading}
                    data-testid="quote-submit-btn"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-zinc-900 px-6 py-3.5 text-sm font-semibold text-white hover:bg-zinc-800 disabled:opacity-60 transition cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    {submitting ? "Guardando cotización..." : "Solicitar Cotización Ahora"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
