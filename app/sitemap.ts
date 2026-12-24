import type { MetadataRoute } from "next";
import { COURSES } from "@/lib/content";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/empresas", "/profesionales", "/cursos", "/certificacionkaizen", ...COURSES.map((c) => `/cursos/${c.slug}`), "/privacidad", "/ascendido-sin-manual", "/ascendido-sin-manual/taller"];
  return paths.map((p) => ({ url: `${SITE.url}${p}` }));
}
