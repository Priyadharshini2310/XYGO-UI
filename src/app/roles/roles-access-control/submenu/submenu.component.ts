import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RoleService } from 'src/app/core/service/role.service';
//import {RolesserviceServic} from 'src\app\roles\rolesservice.service.ts';
@Component({
  selector: 'app-submenu',
  templateUrl: './submenu.component.html',
  styleUrls: ['./submenu.component.sass'],
})
export class SubmenuComponent {
  getid:any;
  getdata:any;

  constructor(
    private service:RoleService,
    public router:ActivatedRoute
    ) {}

    get(){
      this.getdata=this.service.getAll().subscribe((data)=>{
        console.log(data)
this.getdata=data.function;

      })
      // this.getid=this.router.snapshot.paramMap.get('id')
      // if(this.getid){
      //   this.getdata=this.service.getAll().filter((data)=>{
      //     this.getdata.id=this.getid;
      //     console.log('data',this.getdata)
      //   })
      // }
    }






}
