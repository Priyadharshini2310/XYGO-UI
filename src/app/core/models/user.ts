import { Role } from './role';

export interface userDetails {
  userName: string;
  password: string;
  contactNumber: string;
  regEmailId:string;
  country: string;
}

export class User {
  id: number;
  img: string;
  name: string;
  password: string;
  firstName: string;
  lastName: string;
  role: Role;
  token?: string;
  orgId:any;
  data:{
        id: number;
        userId: string ;
        name: string ;
        createon: string ;
        updatedon: string ;
        role: string ;
        memberStatus: string ;
        token: string
  }
}
