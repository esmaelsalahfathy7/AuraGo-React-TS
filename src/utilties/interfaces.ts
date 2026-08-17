export interface User {
  id: number;
  fullName: string;
  email: string;
  password: string;
}

export interface FormFieldData {
  labelText: string;
  inputName: string;
  inputPlaceHolder: string;
  inputValue: string;
  onChange: (value: string, name: string) => void;
  children: React.ReactNode;
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  description: string;
  image: string;
}

export interface BlogCardData {
  id: number;
  title: string;
  description: string;
  image: string;
  category: string;
  postDay: string;
  postedFrom: string;
}

export interface DestinationCardData {
  id: number;
  title: string;
  description: string;
  region: string;
  image: string;
  rate: string;
  isLiked: boolean;
}

export interface TourCardData {
  id: number;
  title: string;
  description: string;
  city: string;
  image: string;
  price: string;
  duration: string;
  tags: string[];
}

export interface Message {
  id: string;
  email: string;
  name: string;
  content: string;
  date: number;
}
