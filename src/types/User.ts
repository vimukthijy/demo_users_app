export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address?: Address | null;
  phone?: string | null;
  website?: string | null;
  company?: Company | null;
}

export interface Address {
  street?: string | null;
  suite?: string | null;
  city?: string | null;
  zipcode?: string | null;
  geo?: Geo | null;
}

export interface Geo {
  lat?: string;
  lng?: string;
}

export interface Company {
  name?: string | null;
  catchPhrase?: string | null;
  bs?: string | null;
}
