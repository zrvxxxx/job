export interface ResponseCardProps {
  responseCreatedAt: string;
  vacancyTitle: string;
  vacancyLocation: string;
  companyName: string;
  userName: string;
  userEmail: string;
}

export interface Response {
  created_at: string;
  user: {
    name: string;
    email: string;
  };
  company: {
    name: string;
  };
  vacancy: {
    title: string;
    location: string;
  };
}
