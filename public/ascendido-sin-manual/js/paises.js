// Todos los países, en español. Primero los de habla hispana de la región.
const CERCA = 'AR BO CL CO CR CU EC SV ES US GT HN MX NI PA PY PE PR DO UY VE'.split(' ');
const RESTO = 'AF AL DE AD AO AG SA DZ AM AU AT AZ BS BD BB BH BE BZ BJ BY BA BW BR BN BG BF BI BT CV KH CM CA QA TD CN CY VA KM KP KR CI HR DK DM EG AE ER SK SI EE SZ ET PH FI FJ FR GA GM GE GH GD GR GN GQ GW GY HT HU IN ID IQ IR IE IS MH SB IL IT JM JP JO KZ KE KG KI KW LA LS LV LB LR LY LI LT LU MK MG MY MW MV ML MT MA MU MR FM MD MC MN ME MZ MM NA NR NP NE NG NO NZ OM NL PK PW PS PG PL PT GB CF CZ CG CD RW RO RU WS KN SM VC LC ST SN RS SC SL SG SY SO LK ZA SD SS SE CH SR TH TW TZ TJ TL TG TO TT TN TM TR TV UA UG UZ VU VN YE DJ ZM ZW'.split(' ');
const nom = new Intl.DisplayNames(['es'], { type: 'region' });
const grupo = (t, l) => `<optgroup label="${t}">${l.map((c) => nom.of(c)).sort((a, b) => a.localeCompare(b, 'es')).map((n) => `<option>${n}</option>`).join('')}</optgroup>`;
export const PAISES = `<option value="">Elige tu país</option>${grupo('Latinoamérica, España y Estados Unidos', CERCA)}${grupo('Todos los demás', RESTO)}`;
