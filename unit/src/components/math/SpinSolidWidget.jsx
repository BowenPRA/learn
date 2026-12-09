/**
 * SpinSolid on a lesson slide (Year 12 Maths 5): the slide's `widget` is data, so the curves
 * come as calcExpr sources and are read here.
 *   widget: { type: 'SpinSolid', params: { outer: 'sqrt(x)', inner: 'x', from: 0, to: 1, labels } }
 */
import { useMemo } from 'react';
import SpinSolid from './SpinSolid.jsx';
import { parseCalc, evalCalc } from '../../utils/calcExpr';

const fnOf = (src) => {
  if (!src) return null;
  const t = parseCalc(String(src));
  return (x) => evalCalc(t, x);
};

export default function SpinSolidWidget({ outer, inner, from, to, labels, slice = true, autoPlay = true, lang = 'en' }) {
  const o = useMemo(() => fnOf(outer), [outer]);
  const i = useMemo(() => fnOf(inner), [inner]);
  const a = Number(evalCalc(parseCalc(String(from))));
  const b = Number(evalCalc(parseCalc(String(to))));
  return <SpinSolid outer={o} inner={i} from={a} to={b} labels={labels} slice={slice} autoPlay={autoPlay} lang={lang} />;
}
