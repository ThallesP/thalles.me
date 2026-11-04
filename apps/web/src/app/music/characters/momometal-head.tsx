import { ChibiFace } from "./chibi-face";
import { ChibiHead } from "./chibi-head";
import { ChibiShoulders } from "./chibi-shoulders";

export function MomometalHead() {
	return (
		<ChibiHead className="block w-full overflow-visible">
			<g fill="#17141b" stroke="none">
				<path d="M54 12 C40 -6 10 -8 -4 6 C-10 14 -8 28 0 40 C4 26 14 16 30 16 C40 16 48 18 54 12 Z" />
				<path d="M60 8 C88 8 108 28 108 56 C108 76 106 92 104 104 C90 108 30 108 16 104 C14 92 12 76 12 56 C12 28 32 8 60 8 Z" />
			</g>
			<ChibiShoulders />
			<path
				fill="#c4162a"
				d="M50 12 C44 4 36 6 38 12 C36 18 44 20 50 12 Z M50 12 C56 4 64 6 62 12 C64 18 56 20 50 12 Z"
			/>
			<ChibiFace mood="calm" />
			<path
				fill="#c4162a"
				stroke="none"
				d="M53 105 C58 107 62 107 67 105 L67 110 C62 112 58 112 53 110 Z"
			/>
			<g fill="#17141b" stroke="none">
				<path d="M18 66 C16 32 36 14 60 14 C84 14 104 32 102 66 C96 58 88 54 80 54 C66 54 50 58 40 64 C34 58 26 58 18 66 Z" />
				<path d="M24 56 C22 70 22 84 22 94 C26 92 30 88 33 82 C33 74 33 66 33 62 Z" />
			</g>
			<path
				stroke="#4a4556"
				strokeWidth="1.5"
				d="M44 26 C52 22 62 21 72 23 M4 10 C12 4 24 2 34 4"
			/>
		</ChibiHead>
	);
}
