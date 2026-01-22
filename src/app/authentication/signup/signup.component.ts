import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { OrganizationService } from 'src/app/core/service/organization/organization.service';
@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.scss'],
})
export class SignupComponent implements OnInit {
  authForm: UntypedFormGroup;
  submitted = false;
  returnUrl: string;
  status:string;
  statusClass:string;
  message:string;
  refEmail:string;
  hide = true;
  chide = true;
  constructor(
    private formBuilder: UntypedFormBuilder,
    private route: ActivatedRoute,
    private orgService: OrganizationService,
    private router: Router
  ) {}
  ngOnInit() {
    this.authForm = this.formBuilder.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: [
        '',
        [Validators.required, Validators.email, Validators.minLength(5)],
      ],
      mobile: [
        '',
        [ Validators.required,Validators.pattern("^((\\+91-?)|0)?[0-9]{10}$")]
      ],
    });
    // get return url from route parameters or default to '/'
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
  }
  get f() {
    return this.authForm.controls;
  }
  onSubmit() {
    this.submitted = true;
   const userData = this.authForm.value;
    // stop here if form is invalid
    if (this.authForm.invalid) {
      return;
    } else {
      console.log(userData);
      this.orgService.registerOrganization(
      userData.firstName,
      userData.lastName,
      userData.email,
      userData.mobile
      ).subscribe((res:any)=>{
console.log(res)
this.hide = false;
if(res.isSuccess === true){
       this.statusClass = "terms-head text-success mb-2 mx-5";
       this.status = "Registered Successfully";
       this.message = "Verify your Account through the Mail sended to";
       this.refEmail = res.data;
} else{
  this.statusClass = "terms-head text-danger mb-2 mx-5";
  this.status = "Error !";
  this.message = "There is an issue";
  this.refEmail = res.data;
}

setTimeout(() => {
  this.router.navigate(['/']);
}, 10000);

     });

    }
  }
}
