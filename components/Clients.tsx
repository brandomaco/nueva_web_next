import Image from "next/image";
import { Reveal, RevealItem, RevealStagger } from "./Reveal";

const CLIENTS = [
  "oben-group",
  "banco-cuscatlan",
  "unifin",
  "follow-up",
  "intelego",
  "afz",
  "path",
  "qds",
  "bbva",
  "cide-pucp",
  "cientifica",
  "axtel",
  "utec",
  "steplix",
  "atlantic-city",
  "tecsup",
];

const COUNTRIES = [
  { flag: "flag-peru", name: "Perú" },
  { flag: "flag-el-salvador", name: "El Salvador" },
  { flag: "flag-ecuador", name: "Ecuador" },
  { flag: "flag-mexico", name: "México" },
  { flag: "flag-costa-rica", name: "Costa Rica" },
  { flag: "flag-chile", name: "Chile" },
  { flag: "flag-argentina", name: "Argentina" },
];

export default function Clients() {
  return (
    <section className="bg-white py-28 md:py-36">
      <div className="container-lab">
        <Reveal>
          <span className="section-label">Algunos de nuestros clientes</span>
          <h2 className="mt-6 max-w-xl text-balance font-display text-3xl font-light leading-tight text-ink md:text-4xl">
            Ellos confiaron en nuestra experiencia y compromiso.
          </h2>
        </Reveal>

        <Reveal delay={0.15} className="mt-8 flex flex-wrap items-center gap-3">
          {COUNTRIES.map((c) => (
            <span
              key={c.flag}
              title={c.name}
              className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-ink/10"
            >
              <Image src={`/images/clients/${c.flag}.png`} alt={c.name} width={64} height={64} className="h-full w-full object-cover" />
            </span>
          ))}
          <span className="ml-1 text-xs uppercase tracking-[0.1em] text-ink/40">
            Presencia regional
          </span>
        </Reveal>

        <RevealStagger className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-ink/10 bg-ink/10 sm:grid-cols-4">
          {CLIENTS.map((c) => (
            <RevealItem
              key={c}
              className="group flex h-28 items-center justify-center bg-white p-6 transition-colors hover:bg-paper md:h-32"
            >
              <Image
                src={`/images/clients/${c}.png`}
                alt={c}
                width={160}
                height={80}
                className="max-h-12 w-auto object-contain grayscale opacity-70 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100 md:max-h-14"
              />
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
