/**
 * Ability Village -- Admin Blog Manager
 * Create, edit, publish, and delete blog posts
 * Admin-only page
 */
import React, { useState, useEffect } from "react";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Plus,
  Edit2,
  Trash2,
  Eye,
  EyeOff,
  ChevronRight,
  Loader2,
  AlertCircle,
  Save,
  X,
  BookOpen,
  Clock,
  Tag,
  Image,
  ArrowLeft,
  CheckCircle,
} from "lucide-react";
import SEO from "@/components/SEO";

const CATEGORIES = [
  { value: "advocacy", label: "Advocacy" },
  { value: "legislation", label: "Legislation" },
  { value: "research", label: "Research" },
  { value: "technology", label: "Technology" },
  { value: "caregiving", label: "Caregiving" },
  { value: "education", label: "Education" },
  { value: "health", label: "Health" },
  { value: "community", label: "Community" },
  { value: "veterans", label: "Veterans" },
  { value: "foster_care", label: "Foster Care" },
] as const;

type Category = (typeof CATEGORIES)[number]["value"];

interface PostForm {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: Category;
  author: string;
  tags: string;
  readingTime: number;
  published: boolean;
  coverImage: string;
}

const EMPTY_FORM: PostForm = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  category: "advocacy",
  author: "Ability Village Team",
  tags: "",
  readingTime: 5,
  published: false,
  coverImage: "",
};

function slugify(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
}

export default function AdminBlog() {
  const { user, loading, isAuthenticated } = useAuth();
  const canEditContent = user?.role === "admin" || user?.role === "editor";
  const [view, setView] = useState<"list" | "create" | "edit">("list");
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState<PostForm>(EMPTY_FORM);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);
  const [coverUploadError, setCoverUploadError] = useState<string | null>(null);

  const { data: posts, isLoading, refetch } = trpc.blog.getAll.useQuery(undefined, {
    enabled: isAuthenticated && canEditContent,
  });

  const createMutation = trpc.blog.create.useMutation({
    onSuccess: () => { setSaveStatus("saved"); refetch(); setTimeout(() => setView("list"), 1200); },
    onError: () => setSaveStatus("error"),
  });

  const updateMutation = trpc.blog.update.useMutation({
    onSuccess: () => { setSaveStatus("saved"); refetch(); setTimeout(() => setView("list"), 1200); },
    onError: () => setSaveStatus("error"),
  });

  const deleteMutation = trpc.blog.delete.useMutation({
    onSuccess: () => { setDeleteConfirm(null); refetch(); },
  });

  const coverUploadMutation = trpc.blog.uploadCoverImage.useMutation({
    onSuccess: ({ url }) => {
      setForm(current => ({ ...current, coverImage: url }));
      setCoverUploadError(null);
    },
    onError: () => setCoverUploadError("The image could not be uploaded. Please choose a smaller JPG, PNG, WebP, or GIF file and try again."),
  });

  const handleCoverUpload = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setCoverUploadError("Please choose an image file.");
      return;
    }
    if (file.size > 3_500_000) {
      setCoverUploadError("Please choose an image smaller than 3.5 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      const base64Data = result.includes(",") ? result.split(",")[1] : "";
      if (!base64Data) {
        setCoverUploadError("The image could not be read. Please try another file.");
        return;
      }
      coverUploadMutation.mutate({ filename: file.name, mimeType: file.type, base64Data });
    };
    reader.onerror = () => setCoverUploadError("The image could not be read. Please try another file.");
    reader.readAsDataURL(file);
  };

  const handleTitleChange = (title: string) => {
    setForm(f => ({
      ...f,
      title,
      slug: view === "create" ? slugify(title) : f.slug,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveStatus("saving");
    const payload = {
      ...form,
      readingTime: Number(form.readingTime),
      publishedAt: form.published ? new Date() : undefined,
    };
    if (view === "create") {
      createMutation.mutate(payload);
    } else if (editId !== null) {
      updateMutation.mutate({ id: editId, ...payload });
    }
  };

  const openEdit = (post: NonNullable<typeof posts>[number]) => {
    setForm({
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt ?? "",
      content: post.content,
      category: post.category as Category,
      author: post.author ?? "Ability Village Team",
      tags: post.tags ?? "",
      readingTime: post.readingTime ?? 5,
      published: post.published ?? false,
      coverImage: post.coverImage ?? "",
    });
    setEditId(post.id);
    setView("edit");
    setSaveStatus("idle");
  };

  if (loading) {
    return (
    <>
    <SEO title="Admin — Blog Management" description="Ability Village admin blog management." url="/admin/blog" />
<div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.02 80)" }}>
        <Header />
        <main className="flex-1 pt-[88px] flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin" style={{ color: "oklch(0.48 0.12 192)" }} />
        </main>
        <Footer />
      </div>
    </>
  );
  }

  if (!isAuthenticated || !canEditContent) {
    return (
      <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.02 80)" }}>
        <Header />
        <main className="flex-1 pt-[88px] flex items-center justify-center px-4">
          <div className="text-center">
            <AlertCircle className="w-12 h-12 mx-auto mb-4 text-red-400" />
            <h2 className="text-xl font-bold text-gray-700 mb-2">Editor Access Required</h2>
            <p className="text-gray-500 mb-6">You need editor or administrator privileges to manage site content.</p>
            <Link href="/" className="text-sm font-semibold" style={{ color: "oklch(0.48 0.12 192)" }}>
              Return to Home
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "oklch(0.98 0.02 80)" }}>
      <Header />
      <main className="flex-1 pt-[88px]">

        {/* -- HERO -- */}
        <section className="py-10 px-4" style={{ backgroundColor: "oklch(0.22 0.06 240)" }}>
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-2 text-sm mb-4" style={{ color: "oklch(0.65 0.06 192)" }}>
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="w-4 h-4" />
              <Link href="/editors" className="hover:text-white transition-colors">Editor Workspace</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-white">Content Editor</span>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Content Editor
                </h1>
                <p className="text-sm mt-1" style={{ color: "oklch(0.72 0.04 240)" }}>
                  Create, edit, publish, and add cover images for Ability Village articles
                </p>
              </div>
              {view === "list" && (
                <button
                  onClick={() => { setForm(EMPTY_FORM); setView("create"); setSaveStatus("idle"); }}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-medium text-sm transition-all duration-200 hover:-translate-y-0.5"
                  style={{ backgroundColor: "oklch(0.72 0.15 55)" }}
                >
                  <Plus className="w-4 h-4" /> New Post
                </button>
              )}
              {(view === "create" || view === "edit") && (
                <button
                  onClick={() => setView("list")}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-white/70 hover:text-white text-sm transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" /> Back to Posts
                </button>
              )}
            </div>
          </div>
        </section>

        <div className="max-w-5xl mx-auto px-4 py-10">

          {/* -- POST LIST -- */}
          {view === "list" && (
            <>
              {isLoading && (
                <div className="flex items-center justify-center py-16">
                  <Loader2 className="w-6 h-6 animate-spin" style={{ color: "oklch(0.48 0.12 192)" }} />
                </div>
              )}
              {!isLoading && (!posts || posts.length === 0) && (
                <div className="text-center py-20">
                  <BookOpen className="w-12 h-12 mx-auto mb-4 text-gray-200" />
                  <h3 className="text-xl font-semibold text-gray-500 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                    No blog posts yet
                  </h3>
                  <button
                    onClick={() => { setForm(EMPTY_FORM); setView("create"); setSaveStatus("idle"); }}
                    className="px-6 py-3 rounded-xl text-white font-medium text-sm"
                    style={{ backgroundColor: "oklch(0.48 0.12 192)" }}
                  >
                    Create Your First Post
                  </button>
                </div>
              )}
              {!isLoading && posts && posts.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-sm text-gray-500">{posts.length} post{posts.length !== 1 ? "s" : ""} total</p>
                  </div>
                  {posts.map(post => (
                    <div key={post.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
                      {/* Status indicator */}
                      <div className={`w-2 h-2 rounded-full flex-shrink-0 ${post.published ? "bg-green-500" : "bg-gray-300"}`} />
                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 text-sm truncate">{post.title}</h3>
                        <div className="flex items-center gap-3 mt-1 text-xs text-gray-400">
                          <span className="capitalize">{post.category.replace("_", " ")}</span>
                          <span>·</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {post.readingTime ?? 5} min
                          </span>
                          <span>·</span>
                          <span className={post.published ? "text-green-600 font-medium" : "text-gray-400"}>
                            {post.published ? "Published" : "Draft"}
                          </span>
                        </div>
                      </div>
                      {/* Actions */}
                      <div className="flex items-center gap-1 flex-shrink-0">
                        <a href={`/blog/${post.slug}`} target="_blank" rel="noopener noreferrer"
                          className="p-2 rounded-lg text-gray-400 hover:text-teal-600 hover:bg-teal-50 transition-colors"
                          title="Preview">
                          <Eye className="w-4 h-4" />
                        </a>
                        <button
                          onClick={() => openEdit(post)}
                          className="p-2 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        {deleteConfirm === post.id ? (
                          <div className="flex items-center gap-1 ml-1">
                            <button
                              onClick={() => deleteMutation.mutate({ id: post.id })}
                              className="px-2 py-1 rounded text-xs font-medium bg-red-600 text-white hover:bg-red-700"
                            >
                              Confirm
                            </button>
                            <button
                              onClick={() => setDeleteConfirm(null)}
                              className="px-2 py-1 rounded text-xs font-medium bg-gray-200 text-gray-600 hover:bg-gray-300"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setDeleteConfirm(post.id)}
                            className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {/* -- CREATE / EDIT FORM -- */}
          {(view === "create" || view === "edit") && (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main content */}
                <div className="lg:col-span-2 space-y-5">
                  {/* Title */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Title *</label>
                    <input
                      type="text"
                      required
                      value={form.title}
                      onChange={e => handleTitleChange(e.target.value)}
                      placeholder="Enter post title..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:border-transparent"
                      style={{ outlineColor: "oklch(0.48 0.12 192)" }}
                    />
                  </div>

                  {/* Slug */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">URL Slug *</label>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-400">/blog/</span>
                      <input
                        type="text"
                        required
                        value={form.slug}
                        onChange={e => setForm(f => ({ ...f, slug: e.target.value }))}
                        placeholder="url-friendly-slug"
                        className="flex-1 px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:border-transparent"
                        style={{ outlineColor: "oklch(0.48 0.12 192)" }}
                      />
                    </div>
                  </div>

                  {/* Excerpt */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Excerpt</label>
                    <textarea
                      value={form.excerpt}
                      onChange={e => setForm(f => ({ ...f, excerpt: e.target.value }))}
                      placeholder="Brief summary shown in article listings..."
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:border-transparent resize-none"
                      style={{ outlineColor: "oklch(0.48 0.12 192)" }}
                    />
                  </div>

                  {/* Content */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Content * <span className="text-xs text-gray-400 font-normal">(Markdown supported)</span>
                    </label>
                    <textarea
                      required
                      value={form.content}
                      onChange={e => setForm(f => ({ ...f, content: e.target.value }))}
                      placeholder="Write your article content here. Markdown is supported: **bold**, ## headings, - lists, [links](url)..."
                      rows={18}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:border-transparent resize-y font-mono"
                      style={{ outlineColor: "oklch(0.48 0.12 192)" }}
                    />
                  </div>
                </div>

                {/* Sidebar settings */}
                <div className="space-y-5">
                  {/* Publish status */}
                  <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                    <h3 className="font-semibold text-gray-900 text-sm mb-4">Publish Settings</h3>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <div
                        onClick={() => setForm(f => ({ ...f, published: !f.published }))}
                        className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${form.published ? "bg-green-500" : "bg-gray-300"}`}
                      >
                        <div className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${form.published ? "translate-x-5" : "translate-x-0"}`} />
                      </div>
                      <span className="text-sm font-medium text-gray-700">
                        {form.published ? "Published" : "Draft"}
                      </span>
                    </label>
                    <p className="text-xs text-gray-400 mt-2">
                      {form.published ? "This post is visible to all visitors." : "Only admins can see draft posts."}
                    </p>
                  </div>

                  {/* Category */}
                  <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                    <h3 className="font-semibold text-gray-900 text-sm mb-3">Category *</h3>
                    <select
                      value={form.category}
                      onChange={e => setForm(f => ({ ...f, category: e.target.value as Category }))}
                      className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2"
                      style={{ outlineColor: "oklch(0.48 0.12 192)" }}
                    >
                      {CATEGORIES.map(c => (
                        <option key={c.value} value={c.value}>{c.label}</option>
                      ))}
                    </select>
                  </div>

                  {/* Author & Reading time */}
                  <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-4">
                    <h3 className="font-semibold text-gray-900 text-sm">Post Details</h3>
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1.5">Author</label>
                      <input
                        type="text"
                        value={form.author}
                        onChange={e => setForm(f => ({ ...f, author: e.target.value }))}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2"
                        style={{ outlineColor: "oklch(0.48 0.12 192)" }}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1.5">
                        <Clock className="w-3.5 h-3.5 inline mr-1" />Reading Time (min)
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={60}
                        value={form.readingTime}
                        onChange={e => setForm(f => ({ ...f, readingTime: Number(e.target.value) }))}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2"
                        style={{ outlineColor: "oklch(0.48 0.12 192)" }}
                      />
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                    <h3 className="font-semibold text-gray-900 text-sm mb-3">
                      <Tag className="w-3.5 h-3.5 inline mr-1" />Tags
                    </h3>
                    <input
                      type="text"
                      value={form.tags}
                      onChange={e => setForm(f => ({ ...f, tags: e.target.value }))}
                      placeholder="autism, IEP, advocacy..."
                      className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2"
                      style={{ outlineColor: "oklch(0.48 0.12 192)" }}
                    />
                    <p className="text-xs text-gray-400 mt-1.5">Comma-separated</p>
                  </div>

                  {/* Cover image */}
                  <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                    <h3 className="font-semibold text-gray-900 text-sm mb-3">
                      <Image className="w-3.5 h-3.5 inline mr-1" />Cover Image URL
                    </h3>
                    <input
                      type="url"
                      value={form.coverImage}
                      onChange={e => setForm(f => ({ ...f, coverImage: e.target.value }))}
                      placeholder="https://..."
                      className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2"
                      style={{ outlineColor: "oklch(0.48 0.12 192)" }}
                    />
                    <label className="mt-3 flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-teal-200 bg-teal-50 px-3 py-2.5 text-xs font-semibold text-teal-800 transition-colors hover:bg-teal-100">
                      {coverUploadMutation.isPending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Image className="h-3.5 w-3.5" />}
                      {coverUploadMutation.isPending ? "Uploading image..." : "Upload cover image"}
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/gif"
                        className="sr-only"
                        disabled={coverUploadMutation.isPending}
                        onChange={event => handleCoverUpload(event.target.files?.[0])}
                      />
                    </label>
                    {coverUploadError && <p className="mt-2 text-xs font-medium text-red-600" role="alert">{coverUploadError}</p>}
                    {form.coverImage && (
                      <img src={form.coverImage} alt="Cover preview" className="mt-3 w-full h-24 object-cover rounded-lg" />
                    )}
                  </div>

                  {/* Save button */}
                  <button
                    type="submit"
                    disabled={saveStatus === "saving"}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-white font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-60"
                    style={{ backgroundColor: saveStatus === "saved" ? "oklch(0.55 0.15 140)" : "oklch(0.48 0.12 192)" }}
                  >
                    {saveStatus === "saving" && <Loader2 className="w-4 h-4 animate-spin" />}
                    {saveStatus === "saved" && <CheckCircle className="w-4 h-4" />}
                    {saveStatus === "error" && <AlertCircle className="w-4 h-4" />}
                    {saveStatus === "idle" && <Save className="w-4 h-4" />}
                    {saveStatus === "saving" ? "Saving..." : saveStatus === "saved" ? "Saved!" : saveStatus === "error" ? "Error — Retry" : view === "create" ? "Create Post" : "Save Changes"}
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
