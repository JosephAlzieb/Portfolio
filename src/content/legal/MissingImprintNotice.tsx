export default function MissingImprintNotice({
  missing,
  title,
  description,
}: {
  missing: string[];
  title: string;
  description: string;
}) {
  return (
    <div role="alert" className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-5 space-y-3">
      <h2 className="!text-amber-500">⚠ {title}</h2>
      <p>{description}</p>
      <ul className="list-disc pl-5 font-mono text-sm">
        {missing.map((name) => (
          <li key={name}>
            <code>{name}</code>
          </li>
        ))}
      </ul>
    </div>
  );
}
