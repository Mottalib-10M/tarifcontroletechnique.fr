/** Noms officiels des départements (geo.api.gouv.fr, relevé le 2026-10-21), pour l’affichage. */
export const DEPARTEMENTS: Record<string, string> = {"10":"Aube","11":"Aude","12":"Aveyron","13":"Bouches-du-Rhône","14":"Calvados","15":"Cantal","16":"Charente","17":"Charente-Maritime","18":"Cher","19":"Corrèze","21":"Côte-d'Or","22":"Côtes-d'Armor","23":"Creuse","24":"Dordogne","25":"Doubs","26":"Drôme","27":"Eure","28":"Eure-et-Loir","29":"Finistère","30":"Gard","31":"Haute-Garonne","32":"Gers","33":"Gironde","34":"Hérault","35":"Ille-et-Vilaine","36":"Indre","37":"Indre-et-Loire","38":"Isère","39":"Jura","40":"Landes","41":"Loir-et-Cher","42":"Loire","43":"Haute-Loire","44":"Loire-Atlantique","45":"Loiret","46":"Lot","47":"Lot-et-Garonne","48":"Lozère","49":"Maine-et-Loire","50":"Manche","51":"Marne","52":"Haute-Marne","53":"Mayenne","54":"Meurthe-et-Moselle","55":"Meuse","56":"Morbihan","57":"Moselle","58":"Nièvre","59":"Nord","60":"Oise","61":"Orne","62":"Pas-de-Calais","63":"Puy-de-Dôme","64":"Pyrénées-Atlantiques","65":"Hautes-Pyrénées","66":"Pyrénées-Orientales","67":"Bas-Rhin","68":"Haut-Rhin","69":"Rhône","70":"Haute-Saône","71":"Saône-et-Loire","72":"Sarthe","73":"Savoie","74":"Haute-Savoie","75":"Paris","76":"Seine-Maritime","77":"Seine-et-Marne","78":"Yvelines","79":"Deux-Sèvres","80":"Somme","81":"Tarn","82":"Tarn-et-Garonne","83":"Var","84":"Vaucluse","85":"Vendée","86":"Vienne","87":"Haute-Vienne","88":"Vosges","89":"Yonne","90":"Territoire de Belfort","91":"Essonne","92":"Hauts-de-Seine","93":"Seine-Saint-Denis","94":"Val-de-Marne","95":"Val-d'Oise","971":"Guadeloupe","972":"Martinique","973":"Guyane","974":"La Réunion","976":"Mayotte","01":"Ain","02":"Aisne","03":"Allier","04":"Alpes-de-Haute-Provence","05":"Hautes-Alpes","06":"Alpes-Maritimes","07":"Ardèche","08":"Ardennes","09":"Ariège","2A":"Corse-du-Sud","2B":"Haute-Corse"};
export const nomDep = (d: string) => DEPARTEMENTS[d] ?? d;
/** Genre des noms de départements pour l’article : m, f, p (pluriel) ; absent = sans article (Paris, Mayotte, La Réunion). */
const GENRE: Record<string, 'm' | 'f' | 'p'> = Object.fromEntries([
  ...'01 03 12 14 15 18 25 28 29 30 32 34 39 41 45 46 47 49 56 59 62 63 67 68 69 81 82 83 84 90 94 95'.split(' ').map((d) => [d, 'm']),
  ...'02 07 09 10 11 16 17 19 2A 2B 21 23 24 26 27 31 33 35 36 37 38 42 43 44 48 50 51 52 53 54 55 57 58 60 61 70 71 72 73 74 76 77 80 85 86 87 89 91 93 971 972 973'.split(' ').map((d) => [d, 'f']),
  ...'04 05 06 08 13 22 40 64 65 66 78 79 88 92'.split(' ').map((d) => [d, 'p']),
]);
/** « le Loiret », « l’Ariège », « la Gironde », « les Landes », « Paris ». */
export function depLe(d: string): string {
  const nom = nomDep(d), g = GENRE[d];
  if (!g) return nom;
  if (g === 'p') return `les ${nom}`;
  return /^[AEIOUYÉÈ]|^Hérault/.test(nom) ? `l’${nom}` : `${g === 'm' ? 'le' : 'la'} ${nom}`;
}
/** « du Loiret », « de l’Ariège », « de la Gironde », « des Landes », « de Paris ». */
export const depDe = (d: string) => depLe(d).replace(/^le /, 'du ').replace(/^les /, 'des ').replace(/^(?!du |des )/, 'de ');
