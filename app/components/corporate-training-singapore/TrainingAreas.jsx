import SalesTraining from "./SalesTraining";
import Leadership from "./Leadership";
import AiTraining from "./AiTraining";
import Brand from "./Brand";
import {
	TrainingAreaStickyNav,
	TrainingAreaTopTabs,
	useTrainingAreaNav,
} from "./TrainingAreaNav";

/** Wraps Sales → Brand so sticky area tabs only live inside this block. */
export default function TrainingAreas() {
	const { activeButton, hideSticky, topTabsRef, areasRootRef, buttonClicked } =
		useTrainingAreaNav();

	return (
		<div
			ref={areasRootRef}
			id="training-areas"
			className="w-full bg-dark-100 text-white relative"
		>
			<SalesTraining
				areaNav={
					<TrainingAreaTopTabs
						activeButton={activeButton}
						buttonClicked={buttonClicked}
						topTabsRef={topTabsRef}
					/>
				}
			/>
			<Leadership />
			<AiTraining />
			<Brand />
			<TrainingAreaStickyNav
				activeButton={activeButton}
				buttonClicked={buttonClicked}
				hideSticky={hideSticky}
			/>
		</div>
	);
}
