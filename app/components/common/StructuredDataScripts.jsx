import { parseStructuredDataSchema } from "../../utils/schema";

export default function StructuredDataScripts({ articleSchema, faqSchema, howToSchema }) {
	const schemas = [articleSchema, faqSchema, howToSchema]
		.map(parseStructuredDataSchema)
		.filter(Boolean);

	if (!schemas.length) return null;

	return (
		<>
			{schemas.map((schema, index) => (
				<script
					key={index}
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
				/>
			))}
		</>
	);
}
