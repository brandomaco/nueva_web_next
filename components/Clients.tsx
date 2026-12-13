import Image from "next/image";
import { Reveal } from "./Reveal";
import LogoMarquee, { type Logo } from "./LogoMarquee";

// [archivo, nombre, tamaño del archivo, zona con el dibujo: x, y, ancho, alto]
// La zona permite recortar el margen en blanco y que todos se vean de un tamaño parecido.
const CLIENTS: Logo[] = [
  ["oben-group", "Oben Group", [800, 367], [55, 94, 697, 191]],
  ["banco-cuscatlan", "Banco Cuscatlán", [800, 297], [63, 92, 674, 113]],
  ["unifin", "Unifin", [214, 150], [3, 3, 208, 144]],
  ["follow-up", "Follow Up", [600, 191], [29, 25, 541, 141]],
  ["intelego", "Intelego", [300, 94], [0, 0, 300, 94]],
  ["afz", "AFZ", [224, 224], [25, 64, 191, 88]],
  ["path", "PATH", [200, 200], [43, 31, 115, 133]],
  ["qds", "QDS", [200, 200], [5, 73, 190, 52]],
  ["bbva", "BBVA", [800, 450], [115, 139, 570, 172]],
  ["cide-pucp", "CIDE PUCP", [746, 393], [32, 51, 685, 294]],
  ["cientifica", "Universidad Científica del Sur", [566, 132], [8, 11, 550, 109]],
  ["axtel", "Axtel", [200, 200], [15, 70, 166, 60]],
  ["utec", "UTEC", [800, 378], [0, 0, 800, 378]],
  ["steplix", "Steplix", [800, 200], [10, 1, 777, 198]],
  ["atlantic-city", "Atlantic City", [798, 168], [37, 25, 724, 118]],
  ["tecsup", "Tecsup", [800, 800], [56, 258, 688, 284]],
];

const COUNTRIES = [
  ["flag-peru", "Perú"], ["flag-el-salvador", "El Salvador"], ["flag-ecuador", "Ecuador"], ["flag-mexico", "México"],
  ["flag-costa-rica", "Costa Rica"], ["flag-chile", "Chile"], ["flag-argentina", "Argentina"],
];

export default function Clients() {
  return (
    <section aria-labelledby="clientes" className="bg-white py-8 md:py-10">
      <div className="container-lab">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <h2 id="clientes" className="section-label">Confían en nosotros</h2>
          <ul className="flex flex-wrap gap-2" aria-label="Países con presencia">
            {COUNTRIES.map(([file, name]) => (
              <li key={file} title={name} className="h-7 w-7 overflow-hidden rounded-full border border-ink/10">
                <Image src={`/images/clients/${file}.png`} alt={name} width={64} height={64} className="h-full w-full object-cover" />
              </li>
            ))}
          </ul>
        </div>
        <Reveal className="mt-7">
          <LogoMarquee rows={[CLIENTS.slice(0, 8), CLIENTS.slice(8)]} />
        </Reveal>
      </div>
    </section>
  );
}
