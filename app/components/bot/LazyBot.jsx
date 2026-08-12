import { lazy, Suspense, useEffect, useState } from "react";
import { useSearchParams } from "@remix-run/react";

const Main = lazy(() => import("./Main"));

/**
 * Defers the heavy CARA chatbot bundle until the user opens chat
 * (or ?chat=open is present).
 */
export default function LazyBot() {
	const [searchParams] = useSearchParams();
	const [shouldLoad, setShouldLoad] = useState(false);

	useEffect(() => {
		if (searchParams.get("chat") === "open") {
			setShouldLoad(true);
		}
	}, [searchParams]);

	if (shouldLoad) {
		return (
			<Suspense fallback={null}>
				<Main />
			</Suspense>
		);
	}

	return (
		<div className="fixed right-4 md:right-4 xl:right-16 bottom-6 md:bottom-6 xl:bottom-14 z-[90]">
			<button
				type="button"
				aria-label="Open CARA AI chat assistant"
				onClick={() => {
					try {
						sessionStorage.setItem("cara-open", "1");
					} catch {
						/* ignore */
					}
					setShouldLoad(true);
				}}
				className="relative cursor-pointer z-[5]"
			>
				<div
					className="w-[128px] h-[47px] 2xl:w-[146.25px] 2xl:h-[58.75px] flex-shrink-0 blur-[10px] absolute z-1"
					style={{
						background:
							"linear-gradient(225deg, #EBF8FC 8.33%, #7FB8EF 28.88%, #5142F1 48.46%, #1D1D29 77.96%)",
					}}
				/>
				<div
					className="w-[128px] h-[47px] 2xl:w-[146.25px] 2xl:h-[58.75px] flex-shrink-0 flex justify-center items-center rounded-lg border border-white/50 overflow-hidden shadow-md backdrop-blur-[39px]"
					style={{
						background:
							"linear-gradient(229deg, rgba(121, 174, 231, 0.70) 7.02%, rgba(73, 96, 167, 0.70) 25%, rgba(16, 16, 18, 0.70) 61.26%)",
						filter: "drop-shadow(0px 4px 4px rgba(0, 0, 0, 0.25))",
					}}
				>
					<div
						className="flex w-[120px] h-[39px] 2xl:w-[136.25px] 2xl:h-[48.75px] px-[10px] py-[7px] justify-center items-center gap-[6px] flex-shrink-0 rounded-[5px]"
						style={{
							background:
								"linear-gradient(215deg, #3B4F75 12.73%, #1B253E 40.36%, #101012 64.91%)",
						}}
					>
						<img
							src="/svg/chat.svg"
							alt=""
							aria-hidden="true"
							className="w-6 2xl:w-7"
						/>
						<div className="bg-gradient-to-b from-[#ECF9FD] from-[12.87%] to-[#516DB1] to-[86.63%] bg-clip-text text-transparent text-md 2xl:!text-xl font-bold">
							CARA AI
						</div>
					</div>
				</div>
			</button>
		</div>
	);
}
