import { ChibiFace } from "./chibi-face";
import { ChibiHead } from "./chibi-head";
import { ChibiShoulders } from "./chibi-shoulders";

export function SuMetalHead() {
	return (
		<ChibiHead className="block w-full overflow-visible">
			<path
				fill="#17141b"
				stroke="none"
				d="M60 8 C88 8 108 28 108 56 C108 80 108 100 110 118 C96 120 84 120 76 116 L44 116 C36 120 24 120 10 118 C12 100 12 80 12 56 C12 28 32 8 60 8 Z"
			/>
			<ChibiShoulders />
			<ChibiFace mood="stern" />
			<path
				fill="#c4162a"
				stroke="none"
				d="M53 105 C58 107 62 107 67 105 L67 110 C62 112 58 112 53 110 Z"
			/>
			<g fill="#17141b" stroke="none">
				<path d="M18 64 C16 32 36 14 60 14 C84 14 104 32 102 64 C100 62 98 61 96 61 C84 63.5 72 64.5 60 64.5 C48 64.5 36 63.5 24 61 C22 61 20 62 18 64 Z" />
				<path d="M24 56 C22 76 22 96 20 112 C24 114 30 114 34 112 C34 94 34 76 33 62 Z" />
				<path d="M96 56 C98 76 98 96 100 112 C96 114 90 114 86 112 C86 94 86 76 87 62 Z" />
			</g>
			<path
				stroke="#4a4556"
				strokeWidth="1.5"
				d="M42 24 C50 20 62 19 72 21 M27 70 C27 84 26 96 25 106"
			/>
			<g transform="translate(31 31) rotate(-22) scale(0.9)">
				<path
					fill="#fbf7f4"
					d="M-12 -6 C-12 -10 -12 -14 -11 -17 C-10 -19 -8 -19 -7 -17 L-3 -10 C-1 -11 1 -11 3 -10 L7 -17 C8 -19 10 -19 11 -17 C12 -14 12 -10 12 -6 C13 2 8 10 0 16 C-8 10 -13 2 -12 -6 Z"
				/>
				<path
					fill="#c4162a"
					stroke="none"
					d="M-9.5 -15 L-7.5 -10 L-5.5 -11.5 Z M9.5 -15 L7.5 -10 L5.5 -11.5 Z"
				/>
				<path
					stroke="#c4162a"
					strokeWidth="1.6"
					d="M-8 -4 C-6.5 -6 -4.5 -6 -3 -4.5 M8 -4 C6.5 -6 4.5 -6 3 -4.5"
				/>
				<path
					strokeWidth="1.4"
					d="M-8 0 C-6.5 -1 -4.5 -1 -3.5 0.5 M8 0 C6.5 -1 4.5 -1 3.5 0.5"
				/>
				<circle cx="0" cy="12" r="1.6" fill="#c4162a" stroke="none" />
			</g>
		</ChibiHead>
	);
}
