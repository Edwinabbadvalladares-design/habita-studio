"use client";

import React, { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Download,
  Edit3,
  FileJson,
  Image as ImageIcon,
  ImagePlus,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  Search,
  Settings,
  Trash2,
  Users,
} from "lucide-react";
import {
  ClientRecord,
  ClientStatus,
  compressImageFile,
  createId,
  deleteClient,
  exportClientsCsv,
  exportClientsJson,
  listClients,
  STATUS_META,
  upsertClient,
} from "@/lib/clientsDb";
import { buildWhatsAppUrl, formatClientWhatsAppDigits } from "@/lib/config";
import { HabitaLogo } from "@/components/HabitaLogo";
import { ClientModal } from "@/components/ClientModal";
import { Lightbox, LightboxSlide } from "@/components/Lightbox";
import { ContactSettingsModal } from "@/components/ContactSettingsModal";

export function ClientsDashboard() {
  const [clients, setClients] = useState<ClientRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"todos" | ClientStatus>("todos");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<ClientRecord | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<{ slides: LightboxSlide[]; index: number } | null>(
    null
  );
  const [settingsOpen, setSettingsOpen] = useState(false);

  const refresh = async () => {
    try {
      const data = await listClients();
      setClients(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  const stats = useMemo(() => {
    let cotizacion = 0;
    let enProceso = 0;
    let completado = 0;
    let totalPhotos = 0;
    for (const c of clients) {
      if (c.status === "cotizacion") cotizacion++;
      if (c.status === "en_proceso") enProceso++;
      if (c.status === "completado") completado++;
      totalPhotos += c.images.length;
    }
    return { total: clients.length, cotizacion, enProceso, completado, totalPhotos };
  }, [clients]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return clients.filter((c) => {
      if (statusFilter !== "todos" && c.status !== statusFilter) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q) ||
        c.address.toLowerCase().includes(q) ||
        c.notes.toLowerCase().includes(q) ||
        c.services.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [clients, search, statusFilter]);

  const handleSave = async (record: ClientRecord) => {
    await upsertClient(record);
    await refresh();
  };

  const handleDelete = async (id: string) => {
    await deleteClient(id);
    setConfirmDeleteId(null);
    await refresh();
  };

  const handleQuickStatus = async (client: ClientRecord, nextStatus: ClientStatus) => {
    await upsertClient({ ...client, status: nextStatus });
    await refresh();
  };

  const handleQuickAddPhotos = async (
    client: ClientRecord,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    const added = [];
    for (const f of files.slice(0, 6)) {
      const dataUrl = await compressImageFile(f);
      added.push({
        id: createId("img"),
        dataUrl,
        caption: f.name.replace(/\.[^.]+$/, ""),
        addedAt: new Date().toISOString(),
      });
    }
    await upsertClient({
      ...client,
      images: [...client.images, ...added],
    });
    e.target.value = "";
    await refresh();
  };

  const handleRemoveSinglePhoto = async (client: ClientRecord, photoId: string) => {
    await upsertClient({
      ...client,
      images: client.images.filter((img) => img.id !== photoId),
    });
    await refresh();
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-zinc-900 flex flex-col">
      {/* Header del Panel */}
      <header className="sticky top-0 z-30 bg-[#FAF9F6]/92 backdrop-blur-md border-b border-stone-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link href="/" aria-label="Volver al sitio Habita Studio">
              <HabitaLogo variant="dark" size="sm" />
            </Link>
            <span className="hidden sm:inline-block h-6 w-px bg-stone-300" />
            <div className="hidden sm:block">
              <h1 className="font-display text-base font-medium text-zinc-900 leading-tight">
                Base de Datos de Clientes
              </h1>
              <p className="text-xs text-zinc-500">
                Cotizaciones, direcciones e imágenes de referencia del trabajo
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-3.5 py-2 text-xs font-medium text-zinc-700 hover:bg-stone-100 transition"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Sitio Web
            </Link>
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-3.5 py-2 text-xs font-medium text-zinc-700 hover:bg-stone-100 transition cursor-pointer"
            >
              <Settings className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Contacto y Redes</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setEditing(null);
                setModalOpen(true);
              }}
              data-testid="new-client-btn"
              className="inline-flex items-center gap-1.5 rounded-full bg-zinc-900 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800 transition cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Nuevo Cliente
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-8 space-y-6 flex-1">
        {/* Métricas rápidas */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3.5">
          <div className="rounded-2xl bg-white border border-stone-200 p-4">
            <p className="text-xs text-zinc-500 flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5" /> Total Clientes
            </p>
            <p className="mt-1 font-display text-2xl font-medium text-zinc-900">{stats.total}</p>
          </div>
          <div className="rounded-2xl bg-white border border-stone-200 p-4">
            <p className="text-xs text-amber-700">Cotización</p>
            <p className="mt-1 font-display text-2xl font-medium text-zinc-900">
              {stats.cotizacion}
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-stone-200 p-4">
            <p className="text-xs text-sky-700">En Proceso</p>
            <p className="mt-1 font-display text-2xl font-medium text-zinc-900">
              {stats.enProceso}
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-stone-200 p-4">
            <p className="text-xs text-emerald-700">Completados</p>
            <p className="mt-1 font-display text-2xl font-medium text-zinc-900">
              {stats.completado}
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-stone-200 p-4 col-span-2 sm:col-span-1">
            <p className="text-xs text-zinc-500 flex items-center gap-1.5">
              <ImageIcon className="h-3.5 w-3.5" /> Fotos Ref.
            </p>
            <p className="mt-1 font-display text-2xl font-medium text-zinc-900">
              {stats.totalPhotos}
            </p>
          </div>
        </div>

        {/* Barra de búsqueda, filtros y exportación */}
        <div className="rounded-2xl bg-white border border-stone-200 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="h-4 w-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por nombre, teléfono, dirección o servicio..."
              data-testid="clients-search-input"
              className="w-full rounded-xl border border-stone-300 bg-[#FAF9F6] pl-10 pr-4 py-2 text-sm text-zinc-900 focus:border-[#A67C52] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3">
            <div className="flex flex-wrap gap-1.5">
              {(["todos", "cotizacion", "en_proceso", "completado"] as const).map((st) => {
                const active = statusFilter === st;
                const label = st === "todos" ? "Todos" : STATUS_META[st].label;
                return (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                      active
                        ? "bg-zinc-900 text-white"
                        : "bg-[#F3F1EC] text-zinc-700 hover:bg-stone-200"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => exportClientsCsv(filtered)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-stone-100 transition cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                CSV
              </button>
              <button
                type="button"
                onClick={() => exportClientsJson(filtered)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-stone-100 transition cursor-pointer"
              >
                <FileJson className="h-3.5 w-3.5" />
                JSON
              </button>
            </div>
          </div>
        </div>

        {/* Listado de Clientes */}
        {loading ? (
          <div className="rounded-2xl bg-white border border-stone-200 p-12 text-center text-sm text-zinc-500">
            Cargando base de clientes...
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-2xl bg-white border border-stone-200 p-12 text-center space-y-3">
            <p className="font-display text-lg text-zinc-900">No se encontraron clientes</p>
            <p className="text-sm text-zinc-500">
              Ajusta tu búsqueda o agrega un nuevo cliente con fotos de referencia.
            </p>
            <button
              type="button"
              onClick={() => {
                setEditing(null);
                setModalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-zinc-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-zinc-800 transition cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Agregar Cliente
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5" data-testid="clients-grid">
            {filtered.map((client) => {
              const st = STATUS_META[client.status];
              const waHref = buildWhatsAppUrl(
                formatClientWhatsAppDigits(client.phone),
                `Hola ${client.name}, te saludamos de Habita Studio respecto a tu proyecto (${client.services.join(", ")}).`
              );
              const telHref = `tel:${client.phone.replace(/[^+0-9]/g, "")}`;

              return (
                <article
                  key={client.id}
                  data-testid={`client-card-${client.id}`}
                  className="rounded-2xl bg-white border border-stone-200 p-5 sm:p-6 shadow-xs flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    {/* Cabecera cliente */}
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="font-display text-xl font-medium text-zinc-900">
                            {client.name}
                          </h2>
                          <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-[11px] font-medium text-zinc-600">
                            {client.source === "web_quote" ? "Cotización Web" : "Registro Manual"}
                          </span>
                        </div>
                        <p className="mt-1 flex items-center gap-1.5 text-xs text-zinc-600">
                          <MapPin className="h-3.5 w-3.5 text-[#8C6239] shrink-0" />
                          <span>{client.address}</span>
                        </p>
                      </div>

                      <select
                        aria-label={`Estado de ${client.name}`}
                        value={client.status}
                        onChange={(e) =>
                          handleQuickStatus(client, e.target.value as ClientStatus)
                        }
                        className={`rounded-full border px-3 py-1 text-xs font-semibold cursor-pointer focus:outline-none ${st.bg} ${st.text}`}
                      >
                        <option value="cotizacion">Cotización</option>
                        <option value="en_proceso">En Proceso</option>
                        <option value="completado">Completado</option>
                      </select>
                    </div>

                    {/* Teléfono y acciones rápidas */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF9F6] border border-stone-200 px-3 py-1 text-xs font-medium text-zinc-800">
                        <Phone className="h-3.5 w-3.5 text-zinc-500" />
                        {client.phone}
                      </span>
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-semibold text-emerald-800 hover:bg-emerald-600 hover:text-white transition"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        WhatsApp
                      </a>
                      <a
                        href={telHref}
                        className="inline-flex items-center gap-1 rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-zinc-700 hover:bg-stone-200 transition"
                      >
                        Llamar
                      </a>
                      {client.areaM2 && (
                        <span className="rounded-full bg-stone-100 px-3 py-1 text-xs text-zinc-700">
                          Área: {client.areaM2} m²
                        </span>
                      )}
                    </div>

                    {/* Servicios y notas */}
                    <div className="flex flex-wrap gap-1.5">
                      {client.services.map((s) => (
                        <span
                          key={s}
                          className="rounded-lg bg-[#F3F1EC] px-2.5 py-1 text-[11px] font-medium text-zinc-800"
                        >
                          {s}
                        </span>
                      ))}
                    </div>

                    {client.notes && (
                      <p className="text-xs text-zinc-600 leading-relaxed bg-[#FAF9F6] rounded-xl p-3 border border-stone-200/70">
                        {client.notes}
                      </p>
                    )}

                    {/* Imágenes de referencia del trabajo */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                          Imágenes de referencia ({client.images.length})
                        </p>
                        <label className="inline-flex items-center gap-1 text-xs font-medium text-[#8C6239] hover:text-zinc-900 transition cursor-pointer">
                          <ImagePlus className="h-3.5 w-3.5" />
                          Agregar fotos
                          <input
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={(e) => handleQuickAddPhotos(client, e)}
                            className="hidden"
                          />
                        </label>
                      </div>

                      {client.images.length === 0 ? (
                        <p className="text-xs text-zinc-400 italic">
                          Sin imágenes de referencia adjuntas todavía.
                        </p>
                      ) : (
                        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                          {client.images.map((img, imgIdx) => (
                            <div
                              key={img.id}
                              className="group relative rounded-xl overflow-hidden border border-stone-200 bg-stone-100 aspect-square"
                            >
                              <button
                                type="button"
                                onClick={() =>
                                  setLightbox({
                                    slides: client.images.map((i) => ({
                                      src: i.dataUrl,
                                      title: client.name,
                                      subtitle: i.caption || client.address,
                                    })),
                                    index: imgIdx,
                                  })
                                }
                                className="h-full w-full block cursor-pointer"
                              >
                                <img
                                  src={img.dataUrl}
                                  alt={img.caption || `Referencia de ${client.name}`}
                                  className="h-full w-full object-cover group-hover:scale-105 transition duration-300"
                                />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleRemoveSinglePhoto(client, img.id)}
                                aria-label="Eliminar foto"
                                className="absolute top-1 right-1 rounded-full bg-black/70 p-1 text-white opacity-0 group-hover:opacity-100 hover:bg-red-600 transition cursor-pointer"
                              >
                                <Trash2 className="h-3 w-3" />
                              </button>
                              {img.caption && (
                                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-1.5 py-1">
                                  <p className="truncate text-[10px] text-white">{img.caption}</p>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Pie de tarjeta: Editar / Eliminar */}
                  <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-2 text-xs">
                    <span className="text-zinc-400">
                      Registrado:{" "}
                      {new Date(client.createdAt).toLocaleDateString("es-SV", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditing(client);
                          setModalOpen(true);
                        }}
                        className="inline-flex items-center gap-1 rounded-lg border border-stone-300 px-2.5 py-1.5 font-medium text-zinc-700 hover:bg-stone-100 transition cursor-pointer"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                        Editar
                      </button>

                      {confirmDeleteId === client.id ? (
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleDelete(client.id)}
                            className="rounded-lg bg-red-600 px-2.5 py-1.5 font-semibold text-white hover:bg-red-700 transition cursor-pointer"
                          >
                            Confirmar
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="rounded-lg border border-stone-300 px-2 py-1.5 text-zinc-600 hover:bg-stone-100 transition cursor-pointer"
                          >
                            No
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(client.id)}
                          aria-label={`Eliminar a ${client.name}`}
                          className="inline-flex items-center gap-1 rounded-lg border border-stone-200 px-2.5 py-1.5 text-zinc-500 hover:border-red-200 hover:bg-red-50 hover:text-red-700 transition cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Eliminar
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      <ClientModal
        open={modalOpen}
        initial={editing}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
      />

      {lightbox && (
        <Lightbox
          slides={lightbox.slides}
          index={lightbox.index}
          onClose={() => setLightbox(null)}
          onIndexChange={(next) => setLightbox({ ...lightbox, index: next })}
        />
      )}

      <ContactSettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </div>
  );
}
