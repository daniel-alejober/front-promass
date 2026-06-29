"use client";
import { Provider } from "@/features/dashboard/schema/providerSchema";
import React, { createContext, useState } from "react";

export type ProviderContextType = {
  providers: Provider[];
  setProviders: React.Dispatch<React.SetStateAction<Provider[]>>;
  openModal: boolean;
  setOpenModal: React.Dispatch<React.SetStateAction<boolean>>;
  provider: Provider | null;
  setProvider: React.Dispatch<React.SetStateAction<Provider | null>>;
  setOpenBasicModal: React.Dispatch<React.SetStateAction<boolean>>;
  openBasicModal: boolean;
};

const ProviderContext = createContext<ProviderContextType | null>(null);

const ProviderProvider = ({ children }: { children: React.ReactNode }) => {
  const [providers, setProviders] = useState<Provider[]>([]);
  const [provider, setProvider] = useState<null | Provider>(null);
  const [openModal, setOpenModal] = useState(false);
  const [openBasicModal, setOpenBasicModal] = useState(false);
  return (
    <ProviderContext.Provider
      value={{
        providers,
        openModal,
        provider,
        openBasicModal,
        setProviders,
        setOpenModal,
        setProvider,
        setOpenBasicModal,
      }}
    >
      {children}
    </ProviderContext.Provider>
  );
};

export { ProviderProvider };
export default ProviderContext;
