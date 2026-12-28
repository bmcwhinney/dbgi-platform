import Image from "next/image";
import { Logo } from "./Logo";

/**
 * A DBGI postage stamp: Fort Shirley and the bay at Portsmouth. A new picture needs a new file name, three wide by two tall.
 * Decorative. Every measurement is a multiple of --p, the distance between two perforations.
 */
export function Stamp() {
  return (
    <div className="stamp" aria-hidden="true">
      <div className="stamp-paper">
        <Image src="/images/stamp-fort-shirley.jpg" alt="" width={1470} height={980} sizes="270px" />
        <div className="stamp-caption">
          <Logo />
          <span>Dominica</span>
        </div>
      </div>
      <svg className="postmark" viewBox="0 0 190 100">
        <defs>
          <path id="postmark-top" d="M20.5 63.7A32.5 32.5 0 1 1 79.5 63.7" />
          <path id="postmark-bottom" d="M12.9 36.5A39.5 39.5 0 1 0 87.1 36.5" />
        </defs>
        <circle cx="50" cy="50" r="45" />
        <circle cx="50" cy="50" r="27" />
        <text>
          <textPath href="#postmark-top" startOffset="50%">
            PORTSMOUTH
          </textPath>
        </text>
        <text>
          <textPath href="#postmark-bottom" startOffset="50%">
            DOMINICA
          </textPath>
        </text>
        <path d="M101 32q11-7 22 0t22 0 22 0 22 0M101 44q11-7 22 0t22 0 22 0 22 0M101 56q11-7 22 0t22 0 22 0 22 0M101 68q11-7 22 0t22 0 22 0 22 0" />
      </svg>
    </div>
  );
}
