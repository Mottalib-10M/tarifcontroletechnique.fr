/**
 * Mini-simulateur de page (RECETTE §9.3) : un ou deux champs, le chiffre du sujet de la page mis en
 * avant, deux à quatre lignes de détail et un lien vers le calculateur complet. Le calcul vient du
 * moteur du site, décrit dans `lib/mini-specs.ts` (une entrée par sujet). Premier rendu = valeurs
 * par défaut du build (§17.5) ; `data-chrome` : le texte du widget ne compte ni dans les mots ni
 * dans la comparaison entre pages.
 */
import { useMemo, useState } from 'react';
import NumberField from '../ui/NumberField';
import SelectField from '../ui/SelectField';
import { getSpec } from '../../lib/mini-specs';
import { depIndex } from '../../lib/minis/_ct';

interface Props { kind: string; lang?: string; href?: string; /** Marges : le mini principal de la page se colle à la réponse au-dessus. */ spacing?: string }

export default function MiniSim({ kind: k, lang = 'en', href, spacing = 'my-8' }: Props) {
  // « devis_63 » : le mini « devis », ouvert sur le département 63 (champ `d`), pour une page de ville.
  const [kind, dep] = k.split('_');
  const spec = getSpec(kind, lang);
  const [v, setV] = useState<Record<string, number>>(() => Object.fromEntries(spec.inputs.map((i) => [i.id, i.id === 'd' && dep ? depIndex(dep) : i.def])));
  const out = useMemo(() => spec.run(v), [v, spec]);
  const set = (id: string) => (x: number) => setV((o) => ({ ...o, [id]: x }));
  const dessous = spec.inputs.length <= 2;
  const detail = (<>
    {out.rows.length > 0 && <table className="w-full text-sm"><tbody className="divide-y divide-navy-200">
      {out.rows.map(([l, x]) => <tr key={l}><td className="py-1.5 pr-3 text-navy-600 hyphens-auto [overflow-wrap:anywhere]">{l}</td><td className="tabular-nums py-1.5 text-right text-navy-900 [overflow-wrap:break-word]">{x}</td></tr>)}
    </tbody></table>}
    {out.note && <p className="mt-2 text-xs text-navy-500">{out.note}</p>}
  </>);
  return (
    <div data-chrome data-mini={kind} className={`not-prose rechner-mini ${spacing} rounded-xl border border-accent-200 bg-white p-4 shadow-sm sm:p-5`}>
      <p className="text-base font-semibold text-navy-900">{spec.title}</p>
      <div className="mt-3 grid gap-5 sm:grid-cols-2">
        <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
          {spec.inputs.map((i) => i.options
            ? <SelectField key={i.id} id={`m-${kind}-${i.id}`} label={i.label} value={String(v[i.id])} onChange={(x) => set(i.id)(Number(x))} options={i.options} />
            : <NumberField key={i.id} id={`m-${kind}-${i.id}`} label={i.label} value={v[i.id]} onChange={set(i.id)} unit={i.unit} max={i.max} decimals={i.decimals} lang={lang} />)}
        </form>
        <div aria-live="polite" data-resultat className="rounded-lg bg-navy-50 p-4">
          <p className="text-sm font-medium text-navy-600">{out.head[0]}</p>
          <p className="tabular-nums mt-1 text-3xl font-bold text-navy-900">{out.head[1]}</p>
          {!dessous && <div className="mt-3">{detail}</div>}
        </div>
      </div>
      {/* Formulaire d'un ou deux champs : lignes du résultat et note sous les deux colonnes ; dans la colonne du
          résultat, elles laissaient plus de 300 px de vide sous les champs (check-rendu, 2026-11-30). */}
      {dessous && (out.rows.length > 0 || out.note) && <div aria-live="polite" data-detail className="mt-3 rounded-lg bg-navy-50 px-4 pb-3 pt-1">{detail}</div>}
      {href && spec.cta && <a href={href} className="mt-4 inline-block text-sm font-medium text-accent-700 hover:underline">{spec.cta} →</a>}
    </div>
  );
}
