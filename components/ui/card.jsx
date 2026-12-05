import * as React from "react";
import { cn } from "@/lib/utils";

function Card({ className, ...props }) {
  return <div data-slot="card" className={cn("flex flex-col rounded-xl border bg-card text-card-foreground", className)} {...props} />;
}
function CardContent({ className, ...props }) {
  return <div data-slot="card-content" className={cn("px-6", className)} {...props} />;
}
function CardTitle({ className, ...props }) {
  return <h2 data-slot="card-title" className={cn("font-semibold leading-none", className)} {...props} />;
}
function CardDescription({ className, ...props }) {
  return <p data-slot="card-description" className={cn("text-sm text-muted-foreground", className)} {...props} />;
}

export { Card, CardContent, CardTitle, CardDescription };
