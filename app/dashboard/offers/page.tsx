'use client';

import { useCallback, useEffect, useState } from 'react';
import { http, errMsg } from '@/lib/http';
import { OFFER_ICONS, type OfferDTO, type OfferPageContent } from '@/lib/offerContent';
import { DBadge, DModal, StatusMsg, dBtnGhost, dBtnPrimary, dCard, dInput, dLabel, money } from '../_components/dark';
import { ImageUploader } from '../_components/ImageUploader';

type Msg = { type: 'error' | 'success'; text: string } | null;

const emptyOffer = {
  name: '',
  badge: '',
  speed: '',
  price: '',
  billingNote: '/month',
  description: '',
  highlights: '',
  ctaLabel: 'Get Offer',
  ctaHref: '/contact',
  order: '0',
  isFeatured: false,
  isActive: true,
};
type OfferForm = typeof emptyOffer;

// [field, label, max length, multiline]
const PAGE_FIELDS = [
  ['heroTitle', 'Banner title *', 80, false],
  ['heroDescription', 'Banner text', 240, true],
  ['cardsHeading', 'Heading above offer cards', 80, false],
  ['eyebrow', 'Small line above section heading', 60, false],
  ['titleStart', 'Section heading: start', 60, false],
  ['titleAccent', 'Section heading: highlighted word', 30, false],
  ['titleEnd', 'Section heading: end', 60, false],
  ['lead', 'Section paragraph', 500, true],
  ['imageAlt', 'Side image description (alt text)', 160, false],
] as const;

export default function OffersAdminPage() {
  const [offers, setOffers] = useState<OfferDTO[]>([]);
  const [page, setPage] = useState<OfferPageContent | null>(null);
  const [heroFile, setHeroFile] = useState<File | null>(null);
  const [sideFile, setSideFile] = useState<File | null>(null);
  const [msg, setMsg] = useState<Msg>(null);
  const [saving, setSaving] = useState(false);

  // null = closed, id null = new offer
  const [editor, setEditor] = useState<{ id: string | null; form: OfferForm } | null>(null);
  const [formError, setFormError] = useState('');

  const loadOffers = useCallback(async () => {
    try {
      setOffers((await http<{ data: OfferDTO[] }>('/api/offers?all=1')).data);
    } catch (e) {
      setMsg({ type: 'error', text: errMsg(e) });
    }
  }, []);

  useEffect(() => {
    loadOffers();
    http<{ data: OfferPageContent }>('/api/offers/content')
      .then((r) => setPage(r.data))
      .catch((e) => setMsg({ type: 'error', text: errMsg(e) }));
  }, [loadOffers]);

  const openEdit = (o?: OfferDTO) => {
    setFormError('');
    setEditor(
      o
        ? {
            id: o.id,
            form: {
              ...o,
              price: o.price === null ? '' : String(o.price),
              highlights: o.highlights.join('\n'),
              order: String(o.order),
            },
          }
        : { id: null, form: { ...emptyOffer, order: String(offers.length) } }
    );
  };

  const setField = (patch: Partial<OfferForm>) => setEditor((ed) => ed && { ...ed, form: { ...ed.form, ...patch } });

  const saveOffer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editor) return;
    setSaving(true);
    setFormError('');
    try {
      await http(editor.id ? `/api/offers/${editor.id}` : '/api/offers', {
        method: editor.id ? 'PUT' : 'POST',
        json: { ...editor.form, highlights: editor.form.highlights.split('\n') },
      });
      setEditor(null);
      setMsg({ type: 'success', text: 'Offer saved.' });
      loadOffers();
    } catch (err) {
      setFormError(errMsg(err));
    } finally {
      setSaving(false);
    }
  };

  const removeOffer = async (o: OfferDTO) => {
    if (!confirm(`Delete the offer "${o.name}"?`)) return;
    try {
      await http(`/api/offers/${o.id}`, { method: 'DELETE' });
      setMsg({ type: 'success', text: 'Offer deleted.' });
      loadOffers();
    } catch (err) {
      setMsg({ type: 'error', text: errMsg(err) });
    }
  };

  const savePage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!page) return;
    setSaving(true);
    setMsg(null);

    const body = new FormData();
    PAGE_FIELDS.forEach(([key]) => body.append(key, page[key]));
    body.append('features', JSON.stringify(page.features));
    if (heroFile) body.append('heroImage', heroFile);
    if (sideFile) body.append('image', sideFile);

    try {
      const res = await fetch('/api/offers/content', { method: 'PUT', body });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Could not save page');
      setPage(data.data);
      setHeroFile(null);
      setSideFile(null);
      setMsg({ type: 'success', text: 'Page content saved.' });
    } catch (err) {
      setMsg({ type: 'error', text: errMsg(err) });
    } finally {
      setSaving(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const setFeature = (index: number, patch: Partial<OfferPageContent['features'][number]>) =>
    setPage((p) => p && { ...p, features: p.features.map((f, i) => (i === index ? { ...f, ...patch } : f)) });

  return (
    <div className="max-w-4xl space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Offers Page</h1>
          <p className="mt-1 text-sm text-slate-400">Manage the offer cards and the text on /offers.</p>
        </div>
        <button onClick={() => openEdit()} className={`${dBtnPrimary} self-start sm:self-auto`}>+ Add Offer</button>
      </div>

      <StatusMsg msg={msg} />

      {offers.length === 0 ? (
        <div className={`${dCard} p-8 text-center text-sm text-slate-400`}>No offers yet. The card section stays hidden until you add one.</div>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {offers.map((o) => (
            <li key={o.id} className={`${dCard} space-y-3 p-4 ${o.isActive ? '' : 'opacity-60'}`}>
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-semibold text-slate-100">{o.name}</h3>
                  <p className="text-xs text-slate-400">
                    {o.price === null ? 'No price' : money(o.price)} · order {o.order}
                    {o.isFeatured ? ' · featured' : ''}
                  </p>
                </div>
                <DBadge value={o.isActive ? 'Active' : 'Hidden'} />
              </div>
              <div className="flex gap-4 border-t border-slate-800 pt-3 text-sm">
                <button onClick={() => openEdit(o)} className="cursor-pointer font-medium text-indigo-400 hover:text-indigo-300">Edit</button>
                <button onClick={() => removeOffer(o)} className="ml-auto cursor-pointer font-medium text-red-400 hover:text-red-300">Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {page && (
        <form onSubmit={savePage} className={`${dCard} space-y-5 p-6`}>
          <h2 className="border-b border-slate-800 pb-3 text-lg font-semibold text-slate-100">Page content</h2>

          {PAGE_FIELDS.map(([key, label, max, multiline]) => (
            <label key={key} className="block">
              <span className={dLabel}>{label}</span>
              {multiline ? (
                <textarea rows={3} maxLength={max} value={page[key]} onChange={(e) => setPage({ ...page, [key]: e.target.value })} className={dInput} />
              ) : (
                <input required={key === 'heroTitle'} maxLength={max} value={page[key]} onChange={(e) => setPage({ ...page, [key]: e.target.value })} className={dInput} />
              )}
            </label>
          ))}

          <ImageUploader label="Banner image" file={heroFile} onFile={setHeroFile} currentUrl={page.heroImage} />
          <ImageUploader label="Side image" file={sideFile} onFile={setSideFile} currentUrl={page.image} />

          <div className="space-y-3">
            <span className={dLabel}>Feature highlights (up to 6)</span>
            {page.features.map((f, i) => (
              <div key={i} className="space-y-2 rounded-xl border border-slate-800 p-3">
                <div className="grid gap-2 sm:grid-cols-[1fr_10rem]">
                  <input required aria-label="Feature title" placeholder="Title" maxLength={60} value={f.title} onChange={(e) => setFeature(i, { title: e.target.value })} className={dInput} />
                  <select aria-label="Feature icon" value={f.icon} onChange={(e) => setFeature(i, { icon: e.target.value as (typeof OFFER_ICONS)[number] })} className={dInput}>
                    {OFFER_ICONS.map((icon) => <option key={icon} value={icon}>{icon}</option>)}
                  </select>
                </div>
                <textarea aria-label="Feature description" placeholder="Description" rows={2} maxLength={240} value={f.description} onChange={(e) => setFeature(i, { description: e.target.value })} className={dInput} />
                <button type="button" onClick={() => setPage({ ...page, features: page.features.filter((_, j) => j !== i) })} className="cursor-pointer text-xs font-medium text-red-400">Remove</button>
              </div>
            ))}
            {page.features.length < 6 && (
              <button type="button" onClick={() => setPage({ ...page, features: [...page.features, { title: '', description: '', icon: 'bolt' }] })} className={dBtnGhost}>+ Add feature</button>
            )}
          </div>

          <button type="submit" disabled={saving} className={dBtnPrimary}>{saving ? 'Saving...' : 'Save page content'}</button>
        </form>
      )}

      {editor && (
        <DModal title={editor.id ? 'Edit offer' : 'Add offer'} onClose={() => !saving && setEditor(null)} wide>
          <form onSubmit={saveOffer} className="space-y-4">
            {formError && <StatusMsg msg={{ type: 'error', text: formError }} />}

            <div className="grid gap-4 sm:grid-cols-2">
              {(
                [
                  ['name', 'Offer name *', 80],
                  ['badge', 'Badge (e.g. Limited time)', 30],
                  ['speed', 'Speed (e.g. 30 Mbps)', 40],
                  ['price', 'Price in ৳ (empty to hide)', 10],
                  ['billingNote', 'Billing note', 40],
                  ['order', 'Display order (low first)', 4],
                  ['ctaLabel', 'Button label', 30],
                  ['ctaHref', 'Button link', 300],
                ] as const
              ).map(([key, label, max]) => (
                <label key={key} className="block">
                  <span className={dLabel}>{label}</span>
                  <input
                    type={key === 'price' || key === 'order' ? 'number' : 'text'}
                    min={key === 'price' ? 0 : undefined}
                    required={key === 'name'}
                    maxLength={max}
                    value={editor.form[key]}
                    onChange={(e) => setField({ [key]: e.target.value })}
                    className={dInput}
                  />
                </label>
              ))}
            </div>

            <label className="block">
              <span className={dLabel}>Short description</span>
              <textarea rows={2} maxLength={300} value={editor.form.description} onChange={(e) => setField({ description: e.target.value })} className={dInput} />
            </label>
            <label className="block">
              <span className={dLabel}>Highlights (one per line, up to 10)</span>
              <textarea rows={4} value={editor.form.highlights} onChange={(e) => setField({ highlights: e.target.value })} className={dInput} />
            </label>

            <div className="flex gap-6 text-sm text-slate-300">
              <label className="flex cursor-pointer items-center gap-2">
                <input type="checkbox" checked={editor.form.isFeatured} onChange={(e) => setField({ isFeatured: e.target.checked })} />
                Featured
              </label>
              <label className="flex cursor-pointer items-center gap-2">
                <input type="checkbox" checked={editor.form.isActive} onChange={(e) => setField({ isActive: e.target.checked })} />
                Show on website
              </label>
            </div>

            <div className="flex justify-end gap-3 border-t border-slate-800 pt-4">
              <button type="button" onClick={() => setEditor(null)} disabled={saving} className={dBtnGhost}>Cancel</button>
              <button type="submit" disabled={saving} className={dBtnPrimary}>{saving ? 'Saving...' : 'Save offer'}</button>
            </div>
          </form>
        </DModal>
      )}
    </div>
  );
}
