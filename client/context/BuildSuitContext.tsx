"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";

export type BuildSuitSelections = {
  style?: number;
  fabric?: number;
  color?: number;
  lapel?: number;
  buttons?: number;
  pocket?: number;

  measurements?: {
    chest?: string;
    waist?: string;
    sleeve?: string;
  };
};

type BuildSuitContextType = {
  selections: BuildSuitSelections;

  updateSelection: (
    key: keyof BuildSuitSelections,
    value: any
  ) => void;

  clearSelections: () => void;
};

const BuildSuitContext =
  createContext<BuildSuitContextType | null>(null);

export function BuildSuitProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [selections, setSelections] =
    useState<BuildSuitSelections>({});

  const updateSelection = (
    key: keyof BuildSuitSelections,
    value: any
  ) => {
    setSelections((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const clearSelections = () => {
    setSelections({});
  };

  return (
    <BuildSuitContext.Provider
      value={{
        selections,
        updateSelection,
        clearSelections,
      }}
    >
      {children}
    </BuildSuitContext.Provider>
  );
}

export function useBuildSuit() {
  const context = useContext(BuildSuitContext);

  if (!context) {
    throw new Error(
      "useBuildSuit must be used inside BuildSuitProvider"
    );
  }

  return context;
}