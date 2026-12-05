import { Card, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// "color" es el nombre de una variable CSS (ver app/globals.css): zafiro, esmeralda...
export function CocktailCard({ name, color, price, tag, description }) {
  const accent = `var(--${color})`;

  return (
    <Card
      style={{ "--k": accent }}
      className="neon-card relative items-center gap-1.5 overflow-hidden px-4 py-5 text-center sm:px-5 lg:py-7"
    >
      <CardContent className="flex flex-col items-center gap-1.5 p-0">
        <CardTitle className="neon-text font-display text-[clamp(1.15rem,5.2vw,1.6rem)] font-extrabold uppercase leading-tight [overflow-wrap:anywhere]">
          {name}
        </CardTitle>
        <div className="font-display text-[22px] font-bold tabular-nums">{price}</div>
        <CardDescription className="max-w-[38ch] text-balance text-[15px]">{description}</CardDescription>
        <Badge variant="outline" className="neon-badge mt-1.5">{tag}</Badge>
      </CardContent>
    </Card>
  );
}
