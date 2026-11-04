import { GripHand } from "./grip-hand";
import { MoametalHead } from "./moametal-head";
import { MomometalHead } from "./momometal-head";
import { Peeker } from "./peeker";
import { SuMetalHead } from "./su-metal-head";

export function BabymetalPeek() {
	return (
		<>
			<Peeker
				label="Make Su-metal headbang"
				className="top-[14px] w-[64px] translate-x-[24px] -rotate-[16deg] group-hover:translate-x-[16px] group-hover:-rotate-[22deg]"
			>
				<SuMetalHead />
			</Peeker>
			<Peeker
				label="Make Moametal headbang"
				className="top-[88px] w-[60px] translate-x-[26px] -rotate-[6deg] group-hover:translate-x-[18px] group-hover:-rotate-[12deg]"
			>
				<MoametalHead />
			</Peeker>
			<Peeker
				label="Make Momometal headbang"
				className="top-[160px] w-[60px] translate-x-[24px] -rotate-[20deg] group-hover:translate-x-[16px] group-hover:-rotate-[26deg]"
			>
				<MomometalHead />
			</Peeker>
			<GripHand className="top-[30px]" />
		</>
	);
}
