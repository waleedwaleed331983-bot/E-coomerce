import { Component, inject, signal, WritableSignal } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../../services/auth/auth.service';
import { Router } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-resetnewpassword',
  imports: [ReactiveFormsModule,TranslatePipe],
  templateUrl: './resetnewpassword.component.html',
  styleUrl: './resetnewpassword.component.scss',
})
export class ResetnewpasswordComponent {
  router:Router = inject(Router)
  isLoading: WritableSignal<boolean> = signal<boolean>(false)
  errMsg: WritableSignal<string> = signal<string>('')
  authService: AuthService = inject(AuthService)
  resetNewPasswordForm: FormGroup = new FormGroup({
    email: new FormControl(null, [Validators.required, Validators.email]),
    newPassword: new FormControl(null, [Validators.required, Validators.pattern(/^[A-Z][a-z0-9]{7,20}$/)])
  })
  
  submitResetNewPasswordForm() {
    this.isLoading.set(true)
    if (this.resetNewPasswordForm.valid) {
      console.log(this.resetNewPasswordForm.value);
      this.authService.resetNewPassword(this.resetNewPasswordForm.value).subscribe({
        next: res => {
          this.isLoading.set(false)
          console.log(res);
          localStorage.setItem('userToken' , res.token);
          this.authService.decodeUserData();
          this.router.navigate(['home'])
        },
      error: err => {
          this.isLoading.set(false)
          this.errMsg.set(err.error.message)
          console.log(this.errMsg());
        }
      })
    }
  }

}
