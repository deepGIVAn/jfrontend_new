import { IconArrowDown, IconArrowUp, IconPhotoPlus, IconTrash } from "@tabler/icons-react";

// Keep in sync with STAGE_STATIC_MAX on both sites (jfrontend StageImages.jsx, GBA IntheMoment.tsx)
export const STAGE_STATIC_MAX = 5;

let keySeed = 0;
const newKey = () => `stage-${Date.now()}-${keySeed++}`;

// Turns saved stageImages from the API into editor rows
export const toStageImageRows = (stageImages = []) =>
	(stageImages || [])
		.filter((img) => img?.imageUrl)
		.map((img) => ({ key: newKey(), imageUrl: img.imageUrl, imageAlt: img.imageAlt || "", image: null, preview: "" }));

// Adds the rows to the multipart payload, in display order
export const appendStageImages = (formData, rows = []) => {
	const usable = rows.filter((row) => row.image instanceof File || row.imageUrl);
	formData.stageImagesCount = usable.length;
	usable.forEach((row, index) => {
		formData[`stageImages[${index}][imageAlt]`] = row.imageAlt || "";
		formData[`stageImages[${index}][imageUrl]`] = row.imageUrl || "";
		if (row.image instanceof File) {
			formData[`stage_images_${index}`] = row.image;
		}
	});
	return formData;
};

export default function StageImagesEditor({ rows, setRows }) {
	const count = rows.filter((row) => row.image instanceof File || row.imageUrl).length;
	const mode =
		count === 0
			? "Default carousel (no custom images)"
			: count <= STAGE_STATIC_MAX
				? `Static centered row (${count} image${count > 1 ? "s" : ""})`
				: `Scrolling carousel (${count} images)`;

	const update = (key, patch) => setRows((prev) => prev.map((row) => (row.key === key ? { ...row, ...patch } : row)));

	const addRow = () =>
		setRows((prev) => [...prev, { key: newKey(), imageUrl: "", imageAlt: "", image: null, preview: "" }]);

	const removeRow = (key) =>
		setRows((prev) => {
			const row = prev.find((r) => r.key === key);
			if (row?.preview) URL.revokeObjectURL(row.preview);
			return prev.filter((r) => r.key !== key);
		});

	const move = (index, delta) =>
		setRows((prev) => {
			const target = index + delta;
			if (target < 0 || target >= prev.length) return prev;
			const next = [...prev];
			[next[index], next[target]] = [next[target], next[index]];
			return next;
		});

	const onFile = (row, file) => {
		if (!file) return;
		if (row.preview) URL.revokeObjectURL(row.preview);
		update(row.key, { image: file, preview: URL.createObjectURL(file) });
	};

	return (
		<div className="border border-gray-200 rounded-lg p-6">
			<div className="flex items-center justify-between mb-2">
				<h3 className="text-lg font-semibold text-gray-900">Stage Images (In the moment. On stage. Impact.)</h3>
				<button
					type="button"
					onClick={addRow}
					className="flex items-center gap-1 px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
				>
					<IconPhotoPlus size={16} /> Add Image
				</button>
			</div>
			<p className="text-xs text-gray-500 mb-1">
				Leave empty to show the default carousel. 1 to {STAGE_STATIC_MAX} images show as a static centered row.{" "}
				{STAGE_STATIC_MAX + 1} or more images scroll as a carousel.
			</p>
			<p className="text-xs text-gray-500 mb-4">
				Add alt text describing each photo for SEO. If left blank, the page hero title is used.
			</p>
			<p className="text-sm font-medium text-blue-700 mb-4">Current display: {mode}</p>

			{rows.map((row, index) => {
				const src = row.preview || row.imageUrl;
				return (
					<div key={row.key} className="border border-gray-200 rounded-lg p-4 mb-4">
						<div className="flex items-center justify-between mb-3">
							<h4 className="text-sm font-medium text-gray-700">Image {index + 1}</h4>
							<div className="flex items-center gap-2">
								<button
									type="button"
									onClick={() => move(index, -1)}
									disabled={index === 0}
									className="text-gray-600 hover:text-gray-900 disabled:opacity-30"
									title="Move up"
								>
									<IconArrowUp size={16} />
								</button>
								<button
									type="button"
									onClick={() => move(index, 1)}
									disabled={index === rows.length - 1}
									className="text-gray-600 hover:text-gray-900 disabled:opacity-30"
									title="Move down"
								>
									<IconArrowDown size={16} />
								</button>
								<button
									type="button"
									onClick={() => removeRow(row.key)}
									className="text-red-600 hover:text-red-800"
									title="Remove image"
								>
									<IconTrash size={16} />
								</button>
							</div>
						</div>
						<div className="grid grid-cols-1 md:grid-cols-[96px_1fr_1fr] gap-4 items-start">
							<div className="w-24 h-24 rounded bg-gray-100 overflow-hidden flex items-center justify-center text-xs text-gray-400">
								{src ? <img src={src} alt={row.imageAlt || "Stage image"} className="w-full h-full object-cover" /> : "No image"}
							</div>
							<div>
								<label htmlFor={`${row.key}-file`} className="block text-xs text-gray-600 mb-1">{row.imageUrl || row.image ? "Replace Image" : "Image"}</label>
								<input
									id={`${row.key}-file`}
									type="file"
									accept="image/*"
									onChange={(e) => onFile(row, e.target.files?.[0])}
									className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors text-sm"
								/>
								{row.image instanceof File && <p className="text-xs text-gray-500 mt-1">{row.image.name}</p>}
							</div>
							<div>
								<label htmlFor={`${row.key}-alt`} className="block text-xs text-gray-600 mb-1">Image Alt Text</label>
								<input
									id={`${row.key}-alt`}
									type="text"
									value={row.imageAlt}
									onChange={(e) => update(row.key, { imageAlt: e.target.value })}
									placeholder="e.g. Jerome Joseph keynote on personal branding in Singapore"
									className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors text-sm"
								/>
							</div>
						</div>
					</div>
				);
			})}
		</div>
	);
}
