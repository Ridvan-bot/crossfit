import Link from "next/link";
import { createWorkout, deleteWorkout } from "@/app/actions/crud";
import { VoiceCreateWorkout } from "@/components/VoiceCreateWorkout";
import { parsePreferences, type AthleteInsights } from "@/lib/athlete";
import { createClient } from "@/lib/supabase/server";
import {
  DEFAULT_SESSION_LAYOUT,
  SESSION_LAYOUT_OPTIONS,
  WARMUP_THEME_OPTIONS,
} from "@/lib/session-layout";
import { defaultWodTitle, wodDisplayName, wodNickname, wodNumberLabel } from "@/lib/wod-name";

export default async function WorkoutsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const [{ data: workouts }, { data: profile }, { data: insightsRow }] =
    await Promise.all([
      supabase
        .from("workouts")
        .select("id, title, pass_number, scheduled_date, status")
        .eq("user_id", user!.id)
        .order("pass_number", { ascending: true, nullsFirst: false }),
      supabase
        .from("profiles")
        .select("preferences")
        .eq("id", user!.id)
        .maybeSingle(),
      supabase
        .from("athlete_insights")
        .select("movement_best, recent_sessions, signals, rpe_avg_last_4")
        .eq("user_id", user!.id)
        .maybeSingle(),
    ]);

  const preferences = parsePreferences(profile?.preferences);
  const insights = insightsRow as AthleteInsights | null;

  const nextPassNumber =
    Math.max(0, ...(workouts ?? []).map((w) => w.pass_number ?? 0)) + 1;

  return (
      <main className="ui-page mx-auto flex max-w-5xl flex-col gap-8 px-4 py-10">
        <VoiceCreateWorkout
          preferences={preferences}
          insights={insights}
        />

        <form action={createWorkout} className="ui-card grid gap-3 p-5 md:grid-cols-2">
          <h1 className="ui-eyebrow md:col-span-2">Ny WOD</h1>
          <input
            name="title"
            placeholder={`Namn (valfritt, t.ex. Helen-skalat). Annars ${defaultWodTitle(nextPassNumber)}`}
            aria-label="Namn på WOD (valfritt)"
            className="ui-input"
          />
          <div>
            <input
              name="pass_number"
              type="number"
              min={1}
              placeholder={`#${nextPassNumber} (auto)`}
              className="ui-input"
              aria-label="WOD-nummer (ordning)"
            />
          </div>
          <textarea
            name="notes"
            placeholder="Anteckningar"
            className="ui-input md:col-span-2"
            rows={2}
          />
          <fieldset className="md:col-span-2 space-y-3 rounded-xl border border-white/5 bg-black/20 p-3">
            <legend className="px-1 text-sm text-stone-400">Dagens prioritet</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {SESSION_LAYOUT_OPTIONS.map((opt) => (
                <label
                  key={opt.id}
                  className="inline-flex items-start gap-2 rounded-lg px-2 py-1.5 hover:bg-white/5"
                >
                  <input
                    type="radio"
                    name="template"
                    value={opt.id}
                    defaultChecked={opt.id === DEFAULT_SESSION_LAYOUT}
                    className="mt-1 accent-teal-500"
                  />
                  <span>
                    <span className="text-sm text-stone-200">{opt.label}</span>
                    <span className="mt-0.5 block text-xs text-stone-500">
                      {opt.hint}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="md:col-span-2 space-y-3 rounded-xl border border-white/5 bg-black/20 p-3">
            <legend className="px-1 text-sm text-stone-400">
              Uppvärmning (valfritt — annars följer dagens prioritet)
            </legend>
            <div className="grid gap-2 sm:grid-cols-2">
              <label className="inline-flex items-start gap-2 rounded-lg px-2 py-1.5 hover:bg-white/5">
                <input
                  type="radio"
                  name="warmup"
                  value=""
                  defaultChecked
                  className="mt-1 accent-teal-500"
                />
                <span>
                  <span className="text-sm text-stone-200">Automatisk</span>
                  <span className="mt-0.5 block text-xs text-stone-500">
                    Följer dagens prioritet (t.ex. hinge till styrka+WOD).
                  </span>
                </span>
              </label>
              {WARMUP_THEME_OPTIONS.map((opt) => (
                <label
                  key={opt.id}
                  className="inline-flex items-start gap-2 rounded-lg px-2 py-1.5 hover:bg-white/5"
                >
                  <input
                    type="radio"
                    name="warmup"
                    value={opt.id}
                    className="mt-1 accent-teal-500"
                  />
                  <span>
                    <span className="text-sm text-stone-200">{opt.label}</span>
                    <span className="mt-0.5 block text-xs text-stone-500">
                      {opt.hint}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <button type="submit" className="ui-btn ui-btn-primary md:col-span-2 py-3">
            Skapa WOD
          </button>
        </form>

        <ul className="ui-card divide-y divide-white/5 overflow-hidden">
          {(workouts ?? []).map((w) => (
            <li
              key={w.id}
              className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 transition hover:bg-teal-500/[0.04]"
            >
              <div>
                <Link href={`/workouts/${w.id}`} className="font-semibold hover:text-teal-300">
                  {wodDisplayName(w.title, w.pass_number)}
                  {wodNickname(w.title, w.pass_number) && wodNumberLabel(w.pass_number) ? (
                    <span className="ml-2 text-sm font-normal text-stone-500">
                      {wodNumberLabel(w.pass_number)}
                    </span>
                  ) : null}
                </Link>
                <p className="mt-0.5 text-sm text-stone-500">
                  <span
                    className={
                      w.status === "done"
                        ? "text-teal-300/90"
                        : w.status === "skipped"
                          ? "text-stone-500"
                          : "text-stone-400"
                    }
                  >
                    {w.status === "done"
                      ? "Genomfört"
                      : w.status === "skipped"
                        ? "Hoppat över"
                        : "Planerat"}
                  </span>
                  {w.scheduled_date ? ` · ${w.scheduled_date}` : ""}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link href={`/workouts/${w.id}/phone`} className="ui-btn ui-btn-primary px-3 py-1.5 text-xs">
                  Telefon
                </Link>
                <Link href={`/workouts/${w.id}/board`} className="ui-btn ui-btn-ghost px-3 py-1.5 text-xs">
                  Tavla
                </Link>
                <form action={deleteWorkout}>
                  <input type="hidden" name="id" value={w.id} />
                  <button
                    type="submit"
                    className="rounded-lg px-3 py-1.5 text-xs text-red-400 hover:bg-red-950/40"
                  >
                    Ta bort
                  </button>
                </form>
              </div>
            </li>
          ))}
          {(workouts ?? []).length === 0 ? (
            <li className="px-4 py-8 text-center text-stone-500">
              Inga WOD:er ännu.
            </li>
          ) : null}
        </ul>
      </main>
  );
}
