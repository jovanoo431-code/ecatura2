/**
 * Renders a <script type="application/ld+json"> tag.
 * Strips undefined values to avoid emitting `"key":undefined` artifacts.
 */
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data, (_k, v) => (v === undefined ? undefined : v)),
      }}
    />
  )
}
