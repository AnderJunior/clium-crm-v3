import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type PrimaryColor = 'blue' | 'violet' | 'emerald' | 'orange' | 'rose' | 'cyan';

interface ColorContextType {
  primaryColor: PrimaryColor;
  setPrimaryColor: (color: PrimaryColor) => void;
}

const ColorContext = createContext<ColorContextType | undefined>(undefined);

const colorValues: Record<PrimaryColor, { hsl: string; foreground: string }> = {
  blue: { hsl: '217 91% 60%', foreground: '0 0% 100%' },
  violet: { hsl: '263 70% 50%', foreground: '0 0% 100%' },
  emerald: { hsl: '160 84% 39%', foreground: '0 0% 100%' },
  orange: { hsl: '25 95% 53%', foreground: '0 0% 100%' },
  rose: { hsl: '350 89% 60%', foreground: '0 0% 100%' },
  cyan: { hsl: '189 94% 43%', foreground: '0 0% 100%' },
};

export function ColorProvider({ children }: { children: ReactNode }) {
  const [primaryColor, setPrimaryColorState] = useState<PrimaryColor>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('clium-primary-color');
      return (saved as PrimaryColor) || 'blue';
    }
    return 'blue';
  });

  const setPrimaryColor = (color: PrimaryColor) => {
    setPrimaryColorState(color);
    localStorage.setItem('clium-primary-color', color);
  };

  useEffect(() => {
    const root = document.documentElement;
    const colorValue = colorValues[primaryColor];
    
    root.style.setProperty('--primary', colorValue.hsl);
    root.style.setProperty('--primary-foreground', colorValue.foreground);
    
    // Also update sidebar accent
    root.style.setProperty('--sidebar-primary', colorValue.hsl);
    root.style.setProperty('--sidebar-primary-foreground', colorValue.foreground);
  }, [primaryColor]);

  return (
    <ColorContext.Provider value={{ primaryColor, setPrimaryColor }}>
      {children}
    </ColorContext.Provider>
  );
}

export function usePrimaryColor() {
  const context = useContext(ColorContext);
  if (context === undefined) {
    throw new Error('usePrimaryColor must be used within a ColorProvider');
  }
  return context;
}

export const availableColors: { id: PrimaryColor; name: string; class: string }[] = [
  { id: 'blue', name: 'Azul', class: 'bg-blue-600' },
  { id: 'violet', name: 'Violeta', class: 'bg-violet-600' },
  { id: 'emerald', name: 'Verde', class: 'bg-emerald-600' },
  { id: 'orange', name: 'Laranja', class: 'bg-orange-600' },
  { id: 'rose', name: 'Rosa', class: 'bg-rose-600' },
  { id: 'cyan', name: 'Ciano', class: 'bg-cyan-600' },
];
