export default function InfoPage({ title, lines }) {
  return (
    <section className="mx-auto my-10 max-w-3xl px-4">
      <h1 className="mb-4 text-2xl font-bold">{title}</h1>
      {lines.map((line) => <p key={line} className="mb-3">{line}</p>)}
    </section>
  )
}
