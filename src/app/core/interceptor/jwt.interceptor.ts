import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from '../service/auth.service';
import { VerificationService } from '../service/verification.service';

@Injectable()
export class JwtInterceptor implements HttpInterceptor {
  constructor(
    private authenticationService: AuthService,
    private verificationService: VerificationService
    ) {}

  intercept(
    request: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    // add authorization header with jwt token if available
    let currentUser = this.authenticationService.currentUserValue;
    let setPassword = this.verificationService.currentUserValue;
    // if (setPassword && setPassword.token) {
    //   request = request.clone({
    //     url: request.url,
    //     // setHeaders: {
    //     //   Authorization: `Bearer ${setPassword.token}`,
    //     // },
    //   });
    // }
    if (currentUser && currentUser.token) {
      request = request.clone({
        url: request.url,
        // setHeaders: {
        //   Authorization: `Bearer ${currentUser.token}`,
        // },
      });
    }

    return next.handle(request);
  }
}
