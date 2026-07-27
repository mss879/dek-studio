import React, { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Loader2, Save, XCircle } from 'lucide-react';
import ImageManager from './ImageManager';
import {
  listOngoing,
  createOngoing,
  updateOngoing,
  deleteOngoing,
  type OngoingAdminRow,
  type OngoingInput,
} from '../../lib/admin';

const emptyDraft: OngoingInput = {
  title: '',
  location: '',
  country: '',
  images: [],
  progress: 0,
  sort_order: 0,
  is_published: true,
};

const OngoingManager: React.FC = () => {
  const [rows, setRows] = useState<OngoingAdminRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | 'new' | null>(null);
  const [draft, setDraft] = useState<OngoingInput>(emptyDraft);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      setRows(await listOngoing());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load ongoing projects');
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

  const startEdit = (row: OngoingAdminRow) => {
    setDraft({
      title: row.title,
      location: row.location,
      country: row.country,
      images: row.images,
      progress: row.progress,
      sort_order: row.sort_order,
      is_published: row.is_published,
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
    try {
      if (editingId === 'new') {
        await createOngoing(draft);
      } else if (editingId) {
        await updateOngoing(editingId, draft);
      }
      await load();
      cancel();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  const remove = async (row: OngoingAdminRow) => {
    if (!window.confirm(`Delete "${row.title}"? This cannot be undone.`)) return;
    try {
      await deleteOngoing(row.id);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed');
    }
  };

  const set = <K extends keyof OngoingInput>(key: K, value: OngoingInput[K]) =>
    setDraft((d) => ({ ...d, [key]: value }));

  return (
    <section className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-lg font-bold text-gray-900">Ongoing Projects</h2>
          <p className="text-sm text-gray-500">Add projects and adjust their completion progress.</p>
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
        <OngoingForm
          draft={draft}
          set={set}
          onSave={save}
          onCancel={cancel}
          saving={saving}
          title="New ongoing project"
        />
      )}

      {loading ? (
        <div className="flex items-center gap-2 text-gray-500 py-6">
          <Loader2 className="w-4 h-4 animate-spin" /> Loading…
        </div>
      ) : rows.length === 0 && editingId !== 'new' ? (
        <p className="text-sm text-gray-400 py-6">No ongoing projects yet.</p>
      ) : (
        <ul className="space-y-3">
          {rows.map((row) =>
            editingId === row.id ? (
              <li key={row.id}>
                <OngoingForm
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
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-gray-900 truncate">{row.title}</p>
                    {!row.is_published && (
                      <span className="text-[10px] uppercase tracking-wide bg-gray-200 text-gray-600 px-1.5 py-0.5 rounded">
                        Hidden
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-500 truncate">
                    {row.location}
                    {row.country ? `, ${row.country}` : ''}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="w-32 bg-gray-200 rounded-full h-1.5">
                      <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: `${row.progress}%` }} />
                    </div>
                    <span className="text-xs font-medium text-blue-600">{row.progress}%</span>
                  </div>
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

interface OngoingFormProps {
  draft: OngoingInput;
  set: <K extends keyof OngoingInput>(key: K, value: OngoingInput[K]) => void;
  onSave: () => void;
  onCancel: () => void;
  saving: boolean;
  title: string;
}

const OngoingForm: React.FC<OngoingFormProps> = ({ draft, set, onSave, onCancel, saving, title }) => (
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
        <span className="block text-gray-700 mb-1">Country</span>
        <input
          value={draft.country}
          onChange={(e) => set('country', e.target.value)}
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
      <span className="block text-sm text-gray-700 mb-1">Progress: {draft.progress}%</span>
      <div className="flex items-center gap-3">
        <input
          type="range"
          min={0}
          max={100}
          value={draft.progress}
          onChange={(e) => set('progress', Number.parseInt(e.target.value, 10))}
          className="flex-1 accent-blue-600"
        />
        <input
          type="number"
          min={0}
          max={100}
          value={draft.progress}
          onChange={(e) => {
            const n = Number.parseInt(e.target.value, 10);
            set('progress', Number.isNaN(n) ? 0 : Math.min(100, Math.max(0, n)));
          }}
          className="w-20 px-2 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
    </div>

    <div className="mb-3">
      <span className="block text-sm text-gray-700 mb-1">Images</span>
      <ImageManager images={draft.images} onChange={(imgs) => set('images', imgs)} />
    </div>

    <label className="flex items-center gap-2 text-sm text-gray-700 mb-4">
      <input
        type="checkbox"
        checked={draft.is_published}
        onChange={(e) => set('is_published', e.target.checked)}
        className="accent-blue-600 w-4 h-4"
      />
      Published (visible on the website)
    </label>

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

export default OngoingManager;
