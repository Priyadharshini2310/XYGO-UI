import { formatDate } from '@angular/common';
export class Group
 {
  id: number;
  img: string;
  name: string;
  email: string;
  date: string;
  address: string;
  mobile: string;
  designation: string;
  description: any;
  constructor(group) {
    {
      this.id = group.id || this.getRandomID();
      this.img = group.img || 'assets/images/user/user1.jpg';
      this.name = group.name || '';
      this.designation = group.designation || '';
      this.email = group.email || '';
      this.date = formatDate(new Date(), 'yyyy-MM-dd', 'en') || '';
      this.address = group.address || '';
      this.mobile = group.mobile || '';
    }
  }
  public getRandomID(): string {
    const S4 = () => {
      return (((1 + Math.random()) * 0x10000) | 0).toString(16).substring(1);
    };
    return S4() + S4();
  }
}
