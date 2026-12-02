import { useState } from "react";
import type { ChangeEvent } from "react";

interface UploadResponse {
	status?: number;
	data?: {
		status?: number;
		image_url?: string;
		message?: string;
	};
}

interface MediaImageUploadFieldProps {
	label?: string;
	fieldName: string;
	value: string;
	onChange: (url: string) => void;
	uploadImage: (payload: FormData) => Promise<UploadResponse | undefined>;
	deleteImage?: (filename: string) => Promise<unknown>;
}

export function extractUploadedFilename(imageUrl: string): string {
	if (!imageUrl) return "";
	const withoutQuery = imageUrl.split("?")[0];
	const parts = withoutQuery.split("/").filter(Boolean);
	return parts[parts.length - 1] || "";
}

export default function MediaImageUploadField({
	label = "Upload Image",
	fieldName,
	value,
	onChange,
	uploadImage,
	deleteImage,
}: MediaImageUploadFieldProps) {
	const [uploading, setUploading] = useState(false);
	const [errorMsg, setErrorMsg] = useState("");

	const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0];
		if (!file) return;
		setErrorMsg("");
		setUploading(true);
		try {
			const formData = new FormData();
			formData.append(fieldName, file);
			const res = await uploadImage(formData);
			const uploadedUrl = res?.data?.image_url || "";
			if (res?.status === 200 && uploadedUrl) {
				onChange(uploadedUrl);
			} else {
				setErrorMsg(res?.data?.message || "Image upload failed.");
			}
		} catch {
			setErrorMsg("Image upload failed.");
		} finally {
			setUploading(false);
			e.target.value = "";
		}
	};

	const handleRemove = async () => {
		if (!value) return;
		const filename = extractUploadedFilename(value);
		if (filename && deleteImage) {
			await deleteImage(filename);
		}
		onChange("");
	};

	return (
		<label>
			<span>{label}</span>
			<div style={{ width: "calc(100% - 150px)", display: "flex", flexDirection: "column", gap: "8px" }}>
				<input
					type="file"
					accept="image/*"
					disabled={uploading}
					onChange={(e) => void handleFileChange(e)}
				/>
				{uploading && (
					<small style={{ color: "#4b5563" }}>Uploading image...</small>
				)}
				{errorMsg && (
					<small style={{ color: "#dc2626" }}>{errorMsg}</small>
				)}
				{value && (
					<div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
						{/* eslint-disable-next-line @next/next/no-img-element */}
						<img
							src={value}
							alt="Uploaded preview"
							style={{
								width: "48px",
								height: "48px",
								objectFit: "cover",
								borderRadius: "6px",
								border: "1px solid #e5e7eb",
							}}
						/>
						<button
							type="button"
							onClick={() => void handleRemove()}
							style={{
								padding: "5px 10px",
								fontSize: "12px",
								borderRadius: "4px",
								border: "1px solid #fca5a5",
								background: "#fef2f2",
								color: "#b91c1c",
								cursor: "pointer",
							}}
						>
							Remove Image
						</button>
					</div>
				)}
			</div>
		</label>
	);
}
