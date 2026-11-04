import type { ComponentType } from "react";

import { BabymetalPeek } from "./babymetal-peek";

export const characterByArtist: Record<string, ComponentType> = {
	babymetal: BabymetalPeek,
};
