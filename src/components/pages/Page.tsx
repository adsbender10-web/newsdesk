/** Narrow text column for policy pages and simple forms. */
export function TextPage({
  title,
  draft,
  children,
}: {
  title: string;
  /** Policy wording that a lawyer has not reviewed. */
  draft?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="max-w-2xl">
      <h1 className="border-b-2 border-ink pb-2 font-serif text-3xl font-bold">{title}</h1>
      {draft && (
        <p className="mt-4 border-l-4 border-alert bg-surface p-3 text-sm font-semibold">
          Draft wording for the preview. It has not been reviewed by a lawyer and is not in force.
        </p>
      )}
      <div className="mt-5 space-y-4 text-lg leading-relaxed [&_h2]:pt-2 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:font-bold [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6">
        {children}
      </div>
    </div>
  );
}

/** A form that is shown but cannot send until the database exists. */
export function PreviewForm({
  notice,
  submit,
  children,
}: {
  notice: string;
  submit: string;
  children: React.ReactNode;
}) {
  return (
    <form className="space-y-4 text-base">
      <p id="form-notice" className="bg-surface p-3 text-sm">
        {notice}
      </p>
      <fieldset disabled aria-describedby="form-notice" className="space-y-4">
        {children}
        <button type="submit" className="button">
          {submit}
        </button>
      </fieldset>
    </form>
  );
}

export function Field({
  label,
  name,
  type = "text",
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <label className="block font-bold">
      {label}
      {type === "textarea" ? (
        <textarea name={name} rows={5} className="field mt-1 font-normal" />
      ) : (
        <input type={type} name={name} autoComplete={autoComplete} className="field mt-1 font-normal" />
      )}
    </label>
  );
}
