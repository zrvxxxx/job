export type User = {
  id: string;
  name: string;
} | null;

export interface UserStore {
  user: User;
  setUser: (user: User) => void;
  clearUser: () => void;
}
