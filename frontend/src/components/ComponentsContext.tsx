import { ButtonHTMLAttributes, ReactNode, createContext, useContext } from 'react';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode };
type Components = { Button: (props: ButtonProps) => ReactNode };
const ComponentsContext = createContext<Components | null>(null);

export function ComponentsProvider({
  color,
  children,
}: {
  color: 'red' | 'green';
  children: ReactNode;
}) {
  const palette =
    color === 'red' ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700';
  const Button = ({ children: buttonChildren, className = '', ...props }: ButtonProps) => (
    <button
      className={`rounded px-4 py-2 font-medium text-white ${palette} ${className}`}
      {...props}
    >
      {buttonChildren}
    </button>
  );
  return <ComponentsContext.Provider value={{ Button }}>{children}</ComponentsContext.Provider>;
}

export function useComponents() {
  const value = useContext(ComponentsContext);
  if (!value) throw new Error('useComponents must be used inside ComponentsProvider');
  return value;
}
