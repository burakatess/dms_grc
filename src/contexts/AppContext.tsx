import { createContext, useContext, useState, ReactNode } from "react";

type AppMode = "DYS" | "GRC";

interface AppContextType {
  appMode: AppMode;
  setAppMode: (mode: AppMode) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [appMode, setAppMode] = useState<AppMode>("DYS");

  return (
    <AppContext.Provider value={{ appMode, setAppMode }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within AppProvider");
  }
  return context;
};
