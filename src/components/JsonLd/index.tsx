interface JsonLdProps {
    data: object;
}

/** Server-rendered schema.org JSON-LD. `<` is escaped so content cannot close the script tag. */
const JsonLd = ({ data }: JsonLdProps) => (
    <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
            __html: JSON.stringify(data).replace(/</g, "\\u003c"),
        }}
    />
);

export default JsonLd;
