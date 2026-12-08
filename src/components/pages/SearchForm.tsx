import { sections } from "@/config/site";

/** A plain GET form: search works without JavaScript. */
export function SearchForm({ q = "", section = "", since = "" }) {
  return (
    <form action="/search" role="search" className="grid gap-3 sm:grid-cols-[1fr_auto_auto_auto] sm:items-end">
      <label className="text-sm font-bold">
        Search for
        <input type="search" name="q" defaultValue={q} required maxLength={100} className="field mt-1 font-normal" />
      </label>
      <label className="text-sm font-bold">
        Section
        <select name="section" defaultValue={section} className="field mt-1 font-normal">
          <option value="">All sections</option>
          {sections.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.name}
            </option>
          ))}
        </select>
      </label>
      <label className="text-sm font-bold">
        Published since
        <input type="date" name="since" defaultValue={since} className="field mt-1 font-normal" />
      </label>
      <button type="submit" className="button">
        Search
      </button>
    </form>
  );
}
