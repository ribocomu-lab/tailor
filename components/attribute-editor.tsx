"use client";
import { ATTR_KEYS, ATTR_LABEL, CATEGORIES, defaultsFor, optionsFor, type AttrKey, type Attributes, type Category } from "@/lib/attributes";

type Props = {
  attrs: Attributes; onAttrs: (a: Attributes) => void;
  picked?: AttrKey[]; onPicked?: (k: AttrKey[]) => void;
};
export function AttributeEditor({ attrs, onAttrs, picked, onPicked }: Props) {
  return (
    <div className="attrs">
      <label className="attr">
        <span>종류</span>
        <select value={attrs.category} onChange={(e) => {
          const c = e.target.value as Category;
          onAttrs({ ...defaultsFor(c), color: attrs.color, material: attrs.material, width: attrs.width });
        }}>
          {CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
        </select>
      </label>
      {ATTR_KEYS.map((k) => (
        <div className="attr" key={k} data-on={picked?.includes(k)}>
          <label htmlFor={`attr-${k}`}>{ATTR_LABEL[k]}</label>
          <select id={`attr-${k}`} value={attrs[k]} onChange={(e) => onAttrs({ ...attrs, [k]: e.target.value })}>
            {optionsFor(k, attrs.category).map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          {picked && onPicked && (
            <button type="button" className="like" aria-pressed={picked.includes(k)}
              onClick={() => onPicked(picked.includes(k) ? picked.filter((p) => p !== k) : [...picked, k])}>
              {picked.includes(k) ? "마음에 들어요" : "비교 안 함"}
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
