import { useState } from 'react';
import { Combobox } from './Combobox';
import type { ComboboxOption } from './Combobox';

const frameworks: readonly ComboboxOption[] = [
  { id: 'react', label: 'React', keywords: ['frontend', 'javascript'], meta: 'UI' },
  { id: 'vue', label: 'Vue', keywords: ['frontend', 'javascript'], meta: 'UI' },
  { id: 'angular', label: 'Angular', keywords: ['frontend', 'typescript'], meta: 'UI' },
  { id: 'svelte', label: 'Svelte', keywords: ['frontend', 'compiler'], meta: 'UI' },
  { id: 'next', label: 'Next.js', keywords: ['react', 'fullstack'], meta: 'Full stack' },
  { id: 'nuxt', label: 'Nuxt', keywords: ['vue', 'fullstack'], meta: 'Full stack' },
];

export function ComboboxDemo() {
  const [selected, setSelected] = useState<ComboboxOption | null>(null);

  return (
    <section className="component-demo" aria-labelledby="combobox-demo-title">
      <h2 id="combobox-demo-title">Combobox / autocomplete</h2>
      <div className="combobox-demo">
        <Combobox
          label="Framework"
          options={frameworks}
          placeholder="Search frameworks…"
          onSelectionChange={setSelected}
        />
        <p className="field-hint">Selected: {selected?.label ?? 'None'}</p>
      </div>
    </section>
  );
}
