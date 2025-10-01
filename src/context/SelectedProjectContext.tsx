import React, { createContext, useContext, useState, useMemo } from 'react';

export type Project = {
  id: string;
  name: string;
};

type SelectedProjectContextType = {
  selectedProject: Project | null;
  setSelectedProject: (project: Project | null) => void;
};

const SelectedProjectContext = createContext<SelectedProjectContextType | undefined>(undefined);

export const SelectedProjectProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const value = useMemo(() => ({ selectedProject, setSelectedProject }), [selectedProject]);

  return (
    <SelectedProjectContext.Provider value={value}>{children}</SelectedProjectContext.Provider>
  );
};

export function useSelectedProject() {
  const ctx = useContext(SelectedProjectContext);
  if (!ctx) throw new Error('useSelectedProject must be used within SelectedProjectProvider');
  return ctx;
}

