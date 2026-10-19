import React, { useMemo, useState } from "react";
import { Link } from "wouter";
import { AlertCircle, CheckCircle2, FileText, Image, Loader2, Pencil, Save, UploadCloud, ListChecks, Flag, FileLock2 } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

export default function EditorWorkspace() {
  const { user, loading, isAuthenticated } = useAuth();
  const canEdit = user?.role === "admin" || user?.role === "editor";
  const { data: blocks, isLoading, refetch } = trpc.siteContent.getAll.useQuery(undefined, { enabled: isAuthenticated && canEdit });
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [savedKey, setSavedKey] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const updateMutation = trpc.siteContent.update.useMutation({
    onSuccess: (_, variables) => {
      setSavedKey(variables.contentKey);
      refetch();
      window.setTimeout(() => setSavedKey(current => current === variables.contentKey ? null : current), 2500);
    },
  });
  const uploadMutation = trpc.siteContent.uploadImage.useMutation({
    onError: () => setUploadError("The image could not be uploaded. Please try a smaller JPG, PNG, WebP, or GIF file."),
  });

  const currentValue = (key: string, original: string) => drafts[key] ?? original;
  const homepageBlocks = useMemo(() => (blocks ?? []).filter(block => block.page === "home"), [blocks]);

  const uploadImage = (blockKey: string, file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setUploadError("Please choose an image file.");
      return;
    }
    if (file.size > 3_500_000) {
      setUploadError("Please choose an image smaller than 3.5 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      const base64Data = result.split(",")[1];
      if (!base64Data) return setUploadError("The image could not be read. Please try another file.");
      uploadMutation.mutate({ filename: file.name, mimeType: file.type, base64Data }, {
        onSuccess: ({ url }) => {
          setDrafts(current => ({ ...current, [blockKey]: url }));
          setUploadError(null);
        },
      });
    };
    reader.onerror = () => setUploadError("The image could not be read. Please try another file.");
    reader.readAsDataURL(file);
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-teal-700" /></div>;

  if (!isAuthenticated || !canEdit) {
    return <div className="min-h-screen flex flex-col bg-[oklch(0.98_0.02_80)]"><Header /><main className="flex flex-1 items-center justify-center px-4 pt-24"><div className="max-w-md text-center"><AlertCircle className="mx-auto mb-4 h-12 w-12 text-red-400" /><h1 className="mb-2 text-2xl font-bold text-gray-800">Editor Access Required</h1><p className="text-gray-600">This workspace is available to approved editors and administrators.</p><Link href="/" className="mt-6 inline-flex font-semibold text-teal-700">Return to home</Link></div></main><Footer /></div>;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[oklch(0.98_0.02_80)]">
      <SEO title="Editor Workspace" description="Ability Village content management workspace." url="/editors" />
      <Header />
      <main className="flex-1 pt-[88px]">
        <section className="bg-[oklch(0.22_0.06_240)] px-4 py-10 text-white">
          <div className="mx-auto flex max-w-6xl flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div><p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-teal-200">Ability Village</p><h1 className="font-serif text-3xl font-bold">Editor Workspace</h1><p className="mt-2 max-w-xl text-sm text-slate-200">Update live website copy and images, then manage articles in the established content editor.</p></div>
            <div className="flex flex-wrap gap-3"><Link href="/editors/articles" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[oklch(0.72_0.15_55)] px-5 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"><FileText className="h-4 w-4" /> Manage Articles</Link><Link href="/editors/hub-pathways" className="inline-flex items-center justify-center gap-2 rounded-xl border border-teal-200 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"><ListChecks className="h-4 w-4" /> Edit hub recommendations</Link><Link href="/editors/resource-concerns" className="inline-flex items-center justify-center gap-2 rounded-xl border border-teal-200 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"><Flag className="h-4 w-4" /> Review resource concerns</Link><Link href="/editors/magazine-intake" className="inline-flex items-center justify-center gap-2 rounded-xl border border-amber-200 bg-amber-300/15 px-5 py-3 text-sm font-semibold text-white transition hover:bg-amber-300/25"><FileLock2 className="h-4 w-4" /> Magazine intake</Link></div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 py-10">
          <div className="mb-6 flex items-start gap-3 rounded-2xl border border-teal-100 bg-teal-50 p-4 text-sm text-teal-900"><Pencil className="mt-0.5 h-5 w-5 flex-shrink-0" /><p><strong>Live website content.</strong> Save a block to update the matching public page immediately. Homepage Hero changes affect the headline, description, and background image on the site homepage.</p></div>
          {uploadError && <p role="alert" className="mb-5 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{uploadError}</p>}
          {isLoading ? <div className="flex justify-center py-16"><Loader2 className="h-7 w-7 animate-spin text-teal-700" /></div> : (
            <div className="grid gap-5 lg:grid-cols-2">
              {homepageBlocks.map(block => {
                const value = currentValue(block.contentKey, block.value);
                const changed = value !== block.value;
                const saving = updateMutation.isPending && updateMutation.variables?.contentKey === block.contentKey;
                return <article key={block.contentKey} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                  <div className="mb-4 flex items-start justify-between gap-3"><div><h2 className="font-semibold text-gray-900">{block.label}</h2><p className="mt-1 text-xs text-gray-400">Homepage Hero · {block.contentType === "image" ? "Image" : "Text"}</p></div>{savedKey === block.contentKey && <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700"><CheckCircle2 className="h-4 w-4" /> Saved</span>}</div>
                  {block.contentType === "image" ? <><img src={value} alt="Current homepage hero" className="mb-4 h-36 w-full rounded-xl object-cover" /><input value={value} onChange={event => setDrafts(current => ({ ...current, [block.contentKey]: event.target.value }))} className="mb-3 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm" aria-label={`${block.label} URL`} /><label className="mb-3 flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-teal-200 bg-teal-50 px-3 py-2.5 text-xs font-semibold text-teal-800 hover:bg-teal-100"><UploadCloud className="h-4 w-4" /> {uploadMutation.isPending ? "Uploading image..." : "Upload replacement image"}<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="sr-only" disabled={uploadMutation.isPending} onChange={event => uploadImage(block.contentKey, event.target.files?.[0])} /></label></> : <textarea value={value} onChange={event => setDrafts(current => ({ ...current, [block.contentKey]: event.target.value }))} rows={block.contentKey === "home.hero.description" ? 5 : 3} className="mb-3 w-full resize-y rounded-lg border border-gray-200 px-3 py-2 text-sm leading-relaxed focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100" aria-label={block.label} />}
                  <button onClick={() => updateMutation.mutate({ contentKey: block.contentKey, value })} disabled={!changed || saving} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-45"><Save className="h-4 w-4" />{saving ? "Saving..." : changed ? "Save live change" : "No changes to save"}</button>
                </article>;
              })}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
