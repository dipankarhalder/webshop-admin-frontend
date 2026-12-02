import { useEffect, useState } from "react";
import type { ChangeEvent } from "react";
import { useRouter } from "next/router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { GAMES } from "@/config/coreRoute";
import { getAdminLayout } from "@/layout/adminLayout";
import { useAuthGuard } from "@/hooks/useAuthGuard";
import { Button, PageHeading } from "@/ui";
import { Toast } from "@/shared/toast";
import { useToast } from "@/hooks/useToast";
import AdminLoading from "@/shared/adminLoading";
import MediaImageUploadField, {
	extractUploadedFilename,
} from "@/shared/MediaImageUploadField";
import {
	delete_game_image,
	get_game_by_id,
	upload_game_images,
	upload_multiple_image,
	upload_single_image,
} from "@/actions/game";
import type { NextPageWithLayout } from "@/types";

interface GameCustomImage {
	image: string;
	purpose: string;
	status: string;
}

interface GameDetailsRecord {
	game_xsolla_id: string;
	game_xsolla_name?: string;
	custom_images?: GameCustomImage[];
}

const UpdateGameImages: NextPageWithLayout = () => {
	useAuthGuard();
	const router = useRouter();
	const queryClient = useQueryClient();
	const rawId = router.query.id;
	const gameId = Array.isArray(rawId) ? rawId[0] : rawId || "";

	const { toastMessage, isToastMessage, toastOpen, openToast, closeToast } = useToast();
	const [toastType, setToastType] = useState<"success" | "error">("success");
	const [bannerImage, setBannerImage] = useState("");
	const [sliderImages, setSliderImages] = useState<string[]>([]);
	const [uploadingMultiple, setUploadingMultiple] = useState(false);

	const { data: gameRecord, isLoading } = useQuery<GameDetailsRecord | null>({
		queryKey: ["games", "detail", gameId],
		enabled: Boolean(gameId),
		queryFn: async () => {
			const res = await get_game_by_id(gameId);
			if (res?.status !== 200) return null;
			const list = res.data?.data;
			return Array.isArray(list) ? list[0] || null : list || null;
		},
	});

	useEffect(() => {
		if (!gameRecord?.custom_images) return;
		const activeImgs = gameRecord.custom_images.filter((img) => img.status === "Y");
		const banner = activeImgs.find((img) => img.purpose === "game_page")?.image || "";
		const sliders = activeImgs
			.filter((img) => img.purpose === "home_page")
			.map((img) => img.image);
		setBannerImage(banner);
		setSliderImages(sliders);
	}, [gameRecord]);

	const handleSliderUpload = async (e: ChangeEvent<HTMLInputElement>) => {
		const files = e.target.files;
		if (!files || files.length === 0) return;
		setUploadingMultiple(true);
		try {
			const formData = new FormData();
			Array.from(files).forEach((file) => {
				formData.append("home_slider_images", file);
			});
			const res = await upload_multiple_image(formData);
			const urls: string[] = Array.isArray(res?.data?.image_url)
				? res.data.image_url
				: [];
			if (res?.status === 200 && urls.length > 0) {
				setSliderImages((prev) => [...prev, ...urls]);
			} else {
				setToastType("error");
				openToast();
				isToastMessage(res?.data?.message || "Failed to upload slider images.");
			}
		} finally {
			setUploadingMultiple(false);
			e.target.value = "";
		}
	};

	const removeSliderImage = async (url: string) => {
		const filename = extractUploadedFilename(url);
		if (filename) {
			await delete_game_image(filename);
		}
		setSliderImages((prev) => prev.filter((item) => item !== url));
	};

	const saveMutation = useMutation({
		mutationFn: async () => {
			if (!gameId) throw new Error("Missing game ID.");
			if (!bannerImage) throw new Error("Please upload a game banner image.");
			if (sliderImages.length === 0) {
				throw new Error("Please upload at least one home slider image.");
			}
			const res = await upload_game_images({
				game_xsolla_id: gameId,
				game_banner_image: bannerImage,
				home_slider_images: sliderImages,
			});
			if (!res || res.status >= 400) {
				throw new Error(res?.data?.message || "Failed to update game images.");
			}
			return res;
		},
		onSuccess: () => {
			void queryClient.invalidateQueries({ queryKey: ["games"] });
			setToastType("success");
			openToast();
			isToastMessage("Game images updated successfully.");
		},
		onError: (err) => {
			setToastType("error");
			openToast();
			isToastMessage(
				err instanceof Error ? err.message : "Failed to update game images."
			);
		},
	});

	if (isLoading || !gameId) {
		return <AdminLoading />;
	}

	return (
		<>
			<div className="appItemsFormCoverMain">
				<div className="formItemsCoverPage">
					<PageHeading
						variant="items"
						title={`Game Images${gameRecord?.game_xsolla_name ? `: ${gameRecord.game_xsolla_name}` : ""}`}
						breadcrumb="... / Games / Update Images"
						backHref={GAMES}
					/>
					<div className="pageItemsFormBody">
						<div className="formRowDivider">
							<div className="fromHeading">
								<h4>Game Media</h4>
							</div>
							<div className="formBody">
								<div className="sectionFormItems">
									<MediaImageUploadField
										label="Banner Image"
										fieldName="game_banner_image"
										value={bannerImage}
										onChange={setBannerImage}
										uploadImage={upload_single_image}
										deleteImage={delete_game_image}
									/>
									<label>
										<span>Home Slider Images</span>
										<div style={{ width: "calc(100% - 150px)", display: "flex", flexDirection: "column", gap: "10px" }}>
											<input
												type="file"
												accept="image/*"
												multiple
												disabled={uploadingMultiple}
												onChange={(e) => void handleSliderUpload(e)}
											/>
											{uploadingMultiple && (
												<small style={{ color: "#4b5563" }}>
													Uploading slider images...
												</small>
											)}
											{sliderImages.length > 0 && (
												<div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
													{sliderImages.map((url) => (
														<div
															key={url}
															style={{
																display: "flex",
																flexDirection: "column",
																alignItems: "center",
																gap: "4px",
															}}
														>
															{/* eslint-disable-next-line @next/next/no-img-element */}
															<img
																src={url}
																alt="Slider preview"
																style={{
																	width: "72px",
																	height: "52px",
																	objectFit: "cover",
																	borderRadius: "6px",
																	border: "1px solid #e5e7eb",
																}}
															/>
															<button
																type="button"
																onClick={() => void removeSliderImage(url)}
																style={{
																	fontSize: "11px",
																	padding: "2px 6px",
																	border: "1px solid #fca5a5",
																	borderRadius: "4px",
																	background: "#fef2f2",
																	color: "#b91c1c",
																	cursor: "pointer",
																}}
															>
																Delete
															</button>
														</div>
													))}
												</div>
											)}
										</div>
									</label>
								</div>
							</div>
						</div>
						<div className="appFormBtn">
							<Button
								variant="primary"
								disabled={saveMutation.isPending}
								onClick={() => saveMutation.mutate()}
							>
								{saveMutation.isPending ? "Saving..." : "Save Game Images"}
							</Button>
						</div>
					</div>
				</div>
			</div>
			{toastOpen && (
				<Toast toastMessage={toastMessage} closeToast={closeToast} typeMessage={toastType} />
			)}
		</>
	);
};

UpdateGameImages.getLayout = getAdminLayout({
	title: "Update Game Images",
	description: "Update Game Images",
});

export default UpdateGameImages;
