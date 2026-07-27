import React, { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Loader2, Save, XCircle } from 'lucide-react';
import ImageManager from './ImageManager';
import {
  listCompleted,
  createCompleted,
  updateCompleted,
  deleteCompleted,
  type CompletedAdminRow,
  type CompletedInput,
} from '../../lib/admin';

const emptyDraft: CompletedInput = {
  title: '',
  location: '',
  section: 'hotel',
  completion_year: '',
  images: [],
  sort_order: 0,
  is_published: true,
  show_in_gallery: true,
};

const CompletedManager: React.FC = () => {
  const [rows, setRows] = useState<CompletedAdminRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | 'new' | null>(null);
  const [draft, setDraft] = useState<CompletedInput>(emptyDraft);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      setRows(await listCompleted());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load completed projects');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const startNew = () => {
    setDraft(emptyDraft);
    setEditingId('new');
  };

  const startEdit = (row: CompletedAdminRow) => {
    setDraft({
      title: row.title,
      location: row.location,
      section: row.section,
      completion_year: row.completion_year ?? '',
      images: row.images,
      sort_order: row.sort_order,
      is_published: row.is_published,
      show_in_gallery: row.show_in_gallery,
    });
    setEditingId(row.id);
  };

  const cancel = () => {
    setEditingId(null);
    setDraft(emptyDraft);
  };

  const save = async () => {
    if (!draft.title.trim()) {
      setError('Title is required.');
      return;
    }
    setSaving(true);
    setError(null);
    const payload: CompletedInput = {
      ...draft,
      completion_year: draft.completion_year?.trim() ? draft.completion_year.trim() : null,
    };
    try {
      if (editingId === 'new') {
        await createCompleted(payload);
      } else if (editingId) {
        await updateCompleted(editingId, payload);
      }
      await load();
      cancel();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  const remove = async (row: CompletedAdminRow) => {
    if (!window.confirm(`Delete "${row.title}"? This cannot be undone.`)) return;
    try {
      await deleteCompleted(row.id);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed');
    }
  };

  const set = <K extends keyof CompletedInput>(key: K, value: CompletedInput[K]) =>
    setDraft((d) => ({ ...d, [key]: value }));

  return (
    <section className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-lg font-bold text-gray-900">Completed Projects</h2>
          <p className="text-sm text-gray-500">
            New projects appear on top of the existing portfolio, and optionally in the gallery.
          </p>
        </div>
        <button
          type="button"
          onClick={startNew}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-blue-600 text-white text-sm font-medium hover:bg-blue-700"
        >
          <Plus className="w-4 h-4" /> New
        </button>
      </div>

      {error && <p className="text-sm text-red-600 mb-4">{error}</p>}

      {editingId === 'new' && (
        <CompletedForm
          draft={draft}
          set={set}
          onSave={save}
          onCancel={cancel}
          saving={saving}
          title="New completed project"
        />
      )}

      {loading ? (
        <div className="flex items-center gap-2 text-gray-500 py-6">
          <Loader2 className="w-4 h-4 animate-spin" /> Loading…
        </div>
      ) : rows.length === 0 && editingId !== 'new' ? (
        <p className="text-sm text-gray-400 py-6">No backend completed projects yet.</p>
      ) : (
        <ul className="space-y-3">
          {rows.map((row) =>
            editingId === row.id ? (
              <li key={row.id}>
                <CompletedForm
                  draft={draft}
                  set={set}
                  onSave={save}
                  onCancel={cancel}
                  saving={saving}
                  title={`Editing: ${row.title}`}
                />
              </li>
            ) : (
              <li
                key={row.id}
                className="flex items-center gap-4 p-3 rounded-lg border border-gray-100 hover:border-gray-200"
              >
                <div className="w-16 h-16 rounded-md overflow-hidden bg-gray-100 flex-shrink-0">
                  {row.images[0] && (
                    <img src={row.images[0]} alt={row.title} className="w-full h-full object-cover" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-semibold text-gray-900 truncate">{row.title}</p>
                    <span className="text-[10px] uppercase tracking-wide bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded">
                      {row.section}
                    </span>
                    {row.show_in_gallery && (
                      <span className="text-[10px] uppercase tracking-wide bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded">
                        Gallery
                      </span>
                    )}
                    {!row.is_published && (
                      <span className="text-[10px] uppercase tracking-wide bg-gray-200 text-gray-600 px-1.5 py-0.5 rounded">
                        Hidden
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-500 truncate">
                    {row.location}
                    {row.completion_year ? ` · ${row.completion_year}` : ''}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => startEdit(row)}
                    className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-md"
                    aria-label="Edit"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(row)}
                    className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-md"
                    aria-label="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </li>
            )
          )}
        </ul>
      )}
    </section>
  );
};

interface CompletedFormProps {
  draft: CompletedInput;
  set: <K extends keyof CompletedInput>(key: K, value: CompletedInput[K]) => void;
  onSave: () => void;
  onCancel: () => void;
  saving: boolean;
  title: string;
}

const CompletedForm: React.FC<CompletedFormProps> = ({ draft, set, onSave, onCancel, saving, title }) => (
  <div className="border border-blue-200 bg-blue-50/40 rounded-lg p-4 mb-4">
    <p className="font-semibold text-gray-900 mb-3">{title}</p>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
      <label className="text-sm">
        <span className="block text-gray-700 mb-1">Title</span>
        <input
          value={draft.title}
          onChange={(e) => set('title', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </label>
      <label className="text-sm">
        <span className="block text-gray-700 mb-1">Location</span>
        <input
          value={draft.location}
          onChange={(e) => set('location', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </label>
      <label className="text-sm">
        <span className="block text-gray-700 mb-1">Section</span>
        <select
          value={draft.section}
          onChange={(e) => set('section', e.target.value as CompletedInput['section'])}
          className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="hotel">Hotels &amp; Resorts</option>
          <option value="commercial">Commercial &amp; Residential</option>
        </select>
      </label>
      <label className="text-sm">
        <span className="block text-gray-700 mb-1">Completion year</span>
        <input
          value={draft.completion_year ?? ''}
          onChange={(e) => set('completion_year', e.target.value)}
          placeholder="e.g. 2026"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </label>
      <label className="text-sm">
        <span className="block text-gray-700 mb-1">Sort order (higher = first)</span>
        <input
          type="number"
          value={draft.sort_order}
          onChange={(e) => set('sort_order', Number.parseInt(e.target.value, 10) || 0)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </label>
    </div>

    <div className="mb-3">
      <span className="block text-sm text-gray-700 mb-1">Images</span>
      <ImageManager images={draft.images} onChange={(imgs) => set('images', imgs)} />
    </div>

    <div className="flex flex-wrap gap-4 mb-4">
      <label className="flex items-center gap-2 text-sm text-gray-700">
        <input
          type="checkbox"
          checked={draft.is_published}
          onChange={(e) => set('is_published', e.target.checked)}
          className="accent-blue-600 w-4 h-4"
        />
        Published
      </label>
      <label className="flex items-center gap-2 text-sm text-gray-700">
        <input
          type="checkbox"
          checked={draft.show_in_gallery}
          onChange={(e) => set('show_in_gallery', e.target.checked)}
          className="accent-blue-600 w-4 h-4"
        />
        Show in gallery
      </label>
    </div>

    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={onSave}
        disabled={saving}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 disabled:opacity-60"
      >
        {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
        Save
      </button>
      <button
        type="button"
        onClick={onCancel}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-gray-100 text-gray-700 text-sm font-medium hover:bg-gray-200"
      >
        <XCircle className="w-4 h-4" /> Cancel
      </button>
    </div>
  </div>
);

export default CompletedManager;
