import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { AuthService } from 'src/app/core/service/auth.service';
import { Role } from 'src/app/core/models/role';
import { UnsubscribeOnDestroyAdapter } from 'src/app/shared/UnsubscribeOnDestroyAdapter';
import { EncrDecrService } from 'src/app/core/Encript_Decript/encr-decr.service';
import { VerificationService } from 'src/app/core/service/verification.service';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
@Component({
  selector: 'app-signin',
  templateUrl: './signin.component.html',
  styleUrls: ['./signin.component.scss'],
})
export class SigninComponent
  extends UnsubscribeOnDestroyAdapter
  implements OnInit
{
  authForm: UntypedFormGroup;
  otpForm: UntypedFormGroup;
  setPasswordForm: UntypedFormGroup;
  submitted = false;
  loading = false;
  loadingOtp= false;
  error = '';
  hide = true;
  hideVerification = true;
  hideOtpVerify = true;
  hideSetPassword = true;
  checked = false;
  encrykey='';
  phone='';
  email='';
  id=null;
  appVersion ='V 2.1.0';
  constructor(
    private formBuilder: UntypedFormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService,
    private verifyService: VerificationService,
    private EncrDecr: EncrDecrService
  ) {
    super();
  }

  ngOnInit() {
    this.getParams();
    this.authForm = this.formBuilder.group({
      username: ['admin', Validators.required],
      password: ['admin@123', Validators.required],
    });
    this.otpForm = this.formBuilder.group({
      accept: [false, Validators.requiredTrue],
      otp: ['',[ Validators.required,Validators.pattern("^[0-9]{6}$")]]
    });
    this.setPasswordForm = this.formBuilder.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required],
    });
    var decrypted = this.EncrDecr.decryptData(this.encrykey.replace(" ","+"));
    const data = decrypted.split("!");
    console.log(data)
    this.phone = data[0];
    this.email = data[1];
    if(decrypted){
      this.verifyService.verifyEmail(this.email);
    }

  }

  getParams(){
    let otpDetails = this.route.snapshot.paramMap.get('otp');
    if(otpDetails){
      this.route.queryParams
      .subscribe(params => {
        this.encrykey = params.orderby;
      }
    );
    this.hideVerification= false;
    this.hideOtpVerify=false;
    }
  }


  get f() {
    return this.authForm.controls;
  }
  adminSet() {
    this.authForm.get('userId').setValue('');
    this.authForm.get('password').setValue('');
  }
  teacherSet() {
    this.authForm.get('userId').setValue('');
    this.authForm.get('password').setValue('');
  }
  studentSet() {
    this.authForm.get('userId').setValue('');
    this.authForm.get('password').setValue('');
  }

  onSubmit() {
    this.submitted = true;
    this.loading = true;
    this.error = '';
    if (this.authForm.invalid) {
      this.error = 'Username and Password not valid !';
      return;
    } else {
      this.subs.sink = this.authService
        .login(this.f.username.value, this.f.password.value)
        .subscribe(

          (res) => {

            if (res) {
              setTimeout(() => {
                const role = this.authService.currentUserValue.role;
                if (role === Role.SuperAdmin) {
                  this.router.navigate(['/super-admin/dashboard/maindashboard']);
                } else if (role === Role.Admin) {
                  this.router.navigate(['/admin/dashboard/admindashboard']);
                } else if (role === Role.User) {
                  this.router.navigate(['/users/dashboard/userdashboard']);
                } else {
                  this.router.navigate(['/authentication/signin']);
                }
                this.loading = false;
              }, 1000);
            } else {
              this.error = 'Invalid Login';
            }
          },
          (error) => {
            console.log(error)
            this.error = error;
            this.submitted = false;
            this.loading = false;
          }
        );
    }
  }


  otpVerification(){
   const data= this.otpForm.value
    if (this.otpForm.invalid) {
      this.error = 'Enter valid OTP !';
      return;
    } else {
this.verifyService.verifyOtp(this.email, this.phone, data.otp).subscribe((responce)=>{
  console.log(responce);
  if(responce.isSuccess === true){
    // this.router.navigate(['/']);
    this.hideOtpVerify=true;
    this.hideSetPassword=false;
    this.id= responce.data.id;
    this.setPasswordForm.controls['username'].setValue(this.email);
  }else{

  }
});

    }
  }

  setPassword(){
    const data= this.setPasswordForm.value
    if(data.password != data.confirmPassword){
      this.error="Please check the Passwords are similar."
    }else{
      this.verifyService.resetPassword(this.id, data.password).subscribe((responce)=>{
        console.log(responce);
        if(responce.isSuccess === true){
          localStorage.removeItem('verifyUser');
      this.router.navigate(['/authentication/signin']);
        }else{
          localStorage.removeItem('verifyUser');
        }
        localStorage.removeItem('verifyUser');
      })
    }
     console.log(data);
  }

  resendOtp(){
    window.location.reload();
  }
}
