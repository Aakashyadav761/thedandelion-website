import type { PhotoCredit as Credit } from "@/lib/types";

function CreditLink({ href, children }: { href?: string; children: string }) {
  if (!href || !/^https?:/.test(href)) return <>{children}</>;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
      {children}
    </a>
  );
}

// Creative Commons photos need the photographer, the source, the licence and a
// note that the picture was changed (we crop them to fit).
export default function PhotoCredit({ credit }: { credit?: Credit }) {
  if (!credit?.name) return null;
  return (
    <>
      Photo: <CreditLink href={credit.sourceUrl}>{credit.name}</CreditLink>
      {credit.license && (
        <>
          , <CreditLink href={credit.licenseUrl}>{credit.license}</CreditLink>, cropped
        </>
      )}
    </>
  );
}
