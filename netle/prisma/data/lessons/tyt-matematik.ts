// TYT Matematik konu anlatımlarını parçalardan toplar.
import { tytMatematik1 } from "./tyt-matematik-1";
import { tytMatematik2 } from "./tyt-matematik-2";
import { tytMatematik3 } from "./tyt-matematik-3";
import { tytMatematik4 } from "./tyt-matematik-4";

export const tytMatematik: Record<string, string> = {
  ...tytMatematik1,
  ...tytMatematik2,
  ...tytMatematik3,
  ...tytMatematik4,
};
