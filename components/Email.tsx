import { SITE } from "@/lib/site";

const [USER, DOMAIN] = SITE.email.split("@");

/** Si no entra en una línea, se corta justo después de la arroba. */
export default function Email() {
  return (
    <>
      {USER}@<wbr />
      {DOMAIN}
    </>
  );
}
