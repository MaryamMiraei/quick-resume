import type { IDataProfile, Sections } from "./TypeData";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
  type Dispatch,
  type SetStateAction,
} from "react";

type DataContextType = {
  data: IDataProfile;
  setData: Dispatch<SetStateAction<IDataProfile>>;

  sections: Sections;
  setSections: Dispatch<SetStateAction<Sections>>;
};

const DataContext = createContext<DataContextType | null>(null);

export const DataProvider = ({ children }: { children: ReactNode }) => {
  const [data, setData] = useState<IDataProfile>({
    name: "",
    summary: "",
    workProfile: "",
    address: "",
    phone: "",
    email: "",
    skills: "",
    education: [],
    projects: [],
    experience: [],
    achievement: "",
    image: "",
  });

  const [sections, setSections] = useState<Sections>({
    projects: true,
    experience: true,
    achievement: true,
  });

  return (
    <DataContext.Provider
      value={{
        data,
        setData,
        sections,
        setSections,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);

  if (!context) {
    throw new Error("useData must be used inside DataProvider");
  }

  return context;
};

export default useData;
