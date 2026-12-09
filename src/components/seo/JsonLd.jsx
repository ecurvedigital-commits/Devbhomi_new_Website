// "<" is escaped so the JSON can never close the <script> tag early.
const safe = (data) => JSON.stringify(data).replaceAll("<", "\\u003c");

/** Renders structured data (schema.org JSON-LD) for search engines. */
const JsonLd = ({ data }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safe(data) }} />;

export default JsonLd;
