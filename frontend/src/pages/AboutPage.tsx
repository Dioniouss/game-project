import { ComponentsProvider, useComponents } from '../components/ComponentsContext';

function Content() {
  const { Button } = useComponents();
  return (
    <main className="mx-auto max-w-4xl p-8">
      <h1 className="mb-4 text-3xl font-bold">About</h1>
      <Button onClick={() => alert('Green context button')}>Context button</Button>
    </main>
  );
}

export function AboutPage() {
  return (
    <ComponentsProvider color="green">
      <Content />
    </ComponentsProvider>
  );
}
