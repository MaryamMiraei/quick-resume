export interface IItem {
  title: string;
  description: string;
}
export interface IDataProfile {
  name: string;
  summary: string;
  workProfile: string;
  address: string;
  phone: string;
  email: string;
  skills: string;
  education: IItem[];
  projects: IItem[];
  experience: IItem[];
  achievement: string;
  image: string;
}
export  type Sections = {
  projects: boolean;
  experience: boolean;
  achievement: boolean;
};

