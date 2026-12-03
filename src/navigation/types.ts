import { User } from '../types/user';

export type RootStackParamList = {
  Users: undefined;

  UserDetails: {
    user: User;
  };
};
