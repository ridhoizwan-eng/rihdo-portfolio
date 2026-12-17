"use client";

import { useCallback, useEffect, useState } from "react";
import { MessageSquare, Send } from "lucide-react";
import { useLang } from "@/components/providers/LanguageProvider";
import { getSupabase, supabaseConfigured, type Comment } from "@/lib/supabase";
import { t } from "@/lib/i18n";

const MAX_NAME = 60;
const MAX_BODY = 500;

export function Guestbook() {
  const { lang } = useLang();
  const [comments, setComments] = useState<Comment[]>([]);
  const [name, setName] = useState("");
  const [body, setBody] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");

  const load = useCallback(async () => {
    const supabase = getSupabase();
    if (!supabase) return;
    const { data } = await supabase
      .from("comments")
      .select("id,name,body,created_at")
      .order("created_at", { ascending: false })
      .limit(50);
    if (data) setComments(data as Comment[]);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const supabase = getSupabase();
    if (!supabase || !name.trim() || !body.trim()) return;

    setStatus("sending");
    const { error } = await supabase
      .from("comments")
      .insert({ name: name.trim().slice(0, MAX_NAME), body: body.trim().slice(0, MAX_BODY) });

    if (error) {
      setStatus("error");
      return;
    }
    setName("");
    setBody("");
    setStatus("idle");
    void load();
  }

  const formatDate = (iso: string) =>
    new Intl.DateTimeFormat(lang === "id" ? "id-ID" : "en-GB", { dateStyle: "medium" }).format(new Date(iso));

  return (
    <div className="card rounded-2xl p-6 sm:p-8">
      <div className="flex items-center gap-3">
        <MessageSquare className="h-5 w-5 text-spark" />
        <h3 className="font-display text-xl font-extrabold">{t.comments.heading[lang]}</h3>
      </div>
      <p className="mt-2 text-sm text-fg-muted">{t.comments.lead[lang]}</p>

      {!supabaseConfigured ? (
        <p className="mt-6 rounded-lg border border-dashed border-line-strong px-4 py-3 text-xs text-fg-muted">
          {t.comments.notConfigured[lang]}
        </p>
      ) : (
        <form onSubmit={submit} className="mt-6 space-y-3">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            maxLength={MAX_NAME}
            placeholder={t.comments.name[lang]}
            className="w-full rounded-lg border border-line bg-bg px-4 py-3 text-sm outline-none focus:border-spark"
          />
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            required
            maxLength={MAX_BODY}
            rows={3}
            placeholder={t.comments.body[lang]}
            className="w-full resize-y rounded-lg border border-line bg-bg px-4 py-3 text-sm outline-none focus:border-spark"
          />
          <div className="flex items-center justify-between gap-4">
            <span className="text-[11px] text-fg-muted">
              {body.length}/{MAX_BODY}
            </span>
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-bold text-bg disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
              {status === "sending" ? t.comments.submitting[lang] : t.comments.submit[lang]}
            </button>
          </div>
          {status === "error" && <p className="text-xs text-red-500">{t.comments.failed[lang]}</p>}
        </form>
      )}

      <div className="mt-8 border-t border-line pt-6">
        <p className="eyebrow mb-4 text-fg-muted">
          {t.comments.count[lang]} ({comments.length})
        </p>
        {comments.length === 0 ? (
          <p className="text-sm text-fg-muted">{t.comments.emptyState[lang]}</p>
        ) : (
          <ul className="space-y-4">
            {comments.map((c) => (
              <li key={c.id} className="flex gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-bg-sunken font-display text-sm font-extrabold text-spark">
                  {c.name.trim().charAt(0).toUpperCase()}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold">
                    {c.name}
                    <span className="ml-2 text-[11px] font-normal text-fg-muted">{formatDate(c.created_at)}</span>
                  </p>
                  <p className="mt-0.5 whitespace-pre-line break-words text-sm text-fg-muted">{c.body}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
