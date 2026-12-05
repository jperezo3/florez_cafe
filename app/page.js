"use client";

import { useEffect, useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { MenuHeader } from "@/components/menu-header";
import { CocktailCard } from "@/components/cocktail-card";
import { PastryCard } from "@/components/pastry-card";
import { cocteles, pasteleria, secciones, footerText } from "@/data/menu";

// Ancho del contenido: 1 columna en celular, 2 en tablet, 3-4 en pantalla grande.
const WRAP = "mx-auto w-full max-w-6xl";
const GRID = `${WRAP} grid grid-cols-1 gap-3.5 px-4 pb-2 pt-3 sm:grid-cols-2 sm:gap-5 sm:px-6 lg:gap-6`;
const GRID_COCTELES = `${GRID} lg:grid-cols-3`;
const GRID_PASTELERIA = `${GRID} lg:grid-cols-4`;

export default function Home() {
  const [tab, setTab] = useState("cocteles");

  // Permite abrir directamente una pestaña con /#pasteleria
  useEffect(() => {
    const read = () => {
      const hash = window.location.hash.slice(1);
      setTab(secciones[hash] ? hash : "cocteles");
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  const onTabChange = (value) => {
    setTab(value);
    window.history.replaceState(null, "", `#${value}`);
  };

  const { title, subtitle } = secciones[tab];

  return (
    <>
      <MenuHeader title={title} subtitle={subtitle} />

      <Tabs value={tab} onValueChange={onTabChange}>
        <TabsList aria-label="Carta" className="mx-auto mt-2 flex w-full max-w-xl gap-2 px-4">
          {Object.entries(secciones).map(([key, { label }]) => (
            <TabsTrigger
              key={key}
              value={key}
              className="flex-1 cursor-pointer rounded-full border border-border bg-card px-3.5 py-3 text-[15px] font-medium uppercase tracking-[.06em] text-muted-foreground data-[state=active]:border-sunrise data-[state=active]:text-foreground data-[state=active]:shadow-[0_0_16px_rgba(255,194,51,.3)]"
            >
              {label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="cocteles">
          <main className={GRID_COCTELES}>
            {cocteles.map((c) => <CocktailCard key={c.name} {...c} />)}
          </main>
        </TabsContent>

        <TabsContent value="pasteleria">
          <main className={GRID_PASTELERIA}>
            {pasteleria.map((p) => <PastryCard key={p.name} {...p} />)}
          </main>
        </TabsContent>
      </Tabs>

      <footer className="mx-auto max-w-6xl px-5 pb-14 pt-6 text-center text-[13px] tracking-[.06em] text-muted-foreground">
        {footerText}
      </footer>
    </>
  );
}
