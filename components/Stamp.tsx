import { Picture } from "./Picture";

/**
 * A DBGI postage stamp: Fort Shirley and the bay at Portsmouth, with a Portsmouth postmark. Decorative.
 * Paper, perforations and ink are printed into the picture by scripts/stamp/make.mjs.
 */
export function Stamp() {
  return (
    <div className="stamp" aria-hidden="true">
      <Picture
        src="/images/stamp-portsmouth.webp"
        alt=""
        sizes="(min-width: 1081px) 360px, (min-width: 721px) 288px, 264px"
      />
    </div>
  );
}
