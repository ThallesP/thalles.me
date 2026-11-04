import { ChibiFace } from "./chibi-face";
import { ChibiHead } from "./chibi-head";
import { ChibiShoulders } from "./chibi-shoulders";

export function MoametalHead() {
	return (
		<ChibiHead className="block w-full overflow-visible">
			<g fill="#17141b" stroke="none">
				<path d="M18 34 C2 36 -8 56 -6 80 C-4 98 4 108 10 114 C8 100 10 84 18 70 C24 60 26 46 18 34 Z" />
				<path d="M102 34 C118 36 128 56 126 80 C124 98 116 108 110 114 C112 100 110 84 102 70 C96 60 94 46 102 34 Z" />
				<path d="M60 8 C88 8 108 28 108 56 C108 76 106 92 104 104 C90 108 30 108 16 104 C14 92 12 76 12 56 C12 28 32 8 60 8 Z" />
			</g>
			<ChibiShoulders />
			<g fill="#c4162a" stroke="none">
				<circle cx="17" cy="36" r="5" />
				<circle cx="103" cy="36" r="5" />
			</g>
			<ChibiFace mood="bright" />
			<path
				fill="#c4162a"
				stroke="none"
				d="M53 105 C58 107 62 107 67 105 L67 110 C62 112 58 112 53 110 Z"
			/>
			<g fill="#17141b" stroke="none">
				<path d="M18 64 C16 32 36 14 60 14 C84 14 104 32 102 64 C98 60 92 58 86 60 C78 62 68 62 62 57 C56 62 44 62 34 60 C28 58 22 60 18 64 Z" />
				<path d="M24 56 C22 70 22 84 22 94 C26 92 30 88 33 82 C33 74 33 66 33 62 Z" />
				<path d="M96 56 C98 70 98 84 98 94 C94 92 90 88 87 82 C87 74 87 66 87 62 Z" />
			</g>
			<path
				stroke="#4a4556"
				strokeWidth="1.5"
				d="M42 24 C50 20 62 19 72 21 M2 60 C0 72 1 86 6 98"
			/>
		</ChibiHead>
	);
}
