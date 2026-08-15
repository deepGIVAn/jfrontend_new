export default function FieldCharCount({ value }) {
	const count = value?.length ?? 0;
	return (
		<p className="text-xs text-gray-500 mt-1">
			{count} {count === 1 ? "character" : "characters"}
		</p>
	);
}
