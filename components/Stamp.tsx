import Image from "next/image";

/**
 * A DBGI postage stamp: Fort Shirley and the bay at Portsmouth, with a Portsmouth postmark. Decorative.
 * Paper, perforations and ink are printed into the picture by scripts/stamp/make.mjs.
 */
export function Stamp() {
  return (
    <div className="stamp" aria-hidden="true">
      <Image src="/images/stamp-portsmouth.webp" alt="" width={1536} height={1152} sizes="360px" />
    </div>
  );
}
