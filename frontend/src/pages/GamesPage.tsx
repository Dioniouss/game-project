
import { Catalog } from '../components/Catalog';
import { ComponentsProvider, useComponents } from '../components/ComponentsContext';

export function GamesPage() {
  return (
    <ComponentsProvider color="red">
      <Catalog />
    </ComponentsProvider>
  );
}
