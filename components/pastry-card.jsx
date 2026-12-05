import Image from "next/image";
import { Card, CardContent, CardTitle, CardDescription } from "@/components/ui/card";

function CupIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-auto w-[30%]">
      <path d="M12 26h34v14a14 14 0 0 1-14 14h-6a14 14 0 0 1-14-14z" />
      <path d="M46 30h4a6 6 0 0 1 0 12h-5" />
      <path d="M22 10c-3 4 3 6 0 10M32 10c-3 4 3 6 0 10" />
    </svg>
  );
}

export function PastryCard({ name, price, image, description }) {
  return (
    <Card className="pastry-card gap-0 overflow-hidden p-0">
      {image ? (
        <Image src={image} alt={name} width={640} height={480} className="aspect-[4/3] h-auto w-full object-cover" />
      ) : (
        <div className="flex aspect-[4/3] items-center justify-center bg-[#1a1612] text-cafe">
          <CupIcon />
        </div>
      )}
      <CardContent className="flex flex-col items-center gap-1 p-4 text-center">
        <CardTitle className="font-display text-[clamp(1.15rem,5.2vw,1.6rem)] font-extrabold uppercase text-sunrise [text-shadow:0_0_14px_rgba(255,194,51,.4)]">
          {name}
        </CardTitle>
        <CardDescription className="text-[15px]">{description}</CardDescription>
        <div className="mt-1 font-display text-[22px] font-bold tabular-nums">{price}</div>
      </CardContent>
    </Card>
  );
}
