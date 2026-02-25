import { forgetPasswordData } from './../../../../shared/models/data';
import { Component, inject, signal, WritableSignal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../services/auth/auth.service';
import { ResetcodeComponent } from '../resetcode/resetcode.component';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-forgetpassword',
  imports: [ReactiveFormsModule, ResetcodeComponent,TranslatePipe],
  templateUrl: './forgetpassword.component.html',
  styleUrl: './forgetpassword.component.scss',
})
export class ForgetpasswordComponent {
  isLoading: WritableSignal<boolean> = signal<boolean>(false)
  errMsg: WritableSignal<string> = signal<string>('')
  authService: AuthService = inject(AuthService)
  forgetPasswordForm: FormGroup = new FormGroup({
    email: new FormControl(null, [Validators.required, Validators.email])
  })
  forgetPasswordFlag: boolean = true
  resetCodeFlag: boolean = false
  submitforgetPasswordForm() {
    this.isLoading.set(true)
    if (this.forgetPasswordForm.valid) {
      console.log(this.forgetPasswordForm.value);
      this.authService.forgetPassword(this.forgetPasswordForm.value).subscribe({
        next: res => {
          this.isLoading.set(false)
          console.log(res);
          this.forgetPasswordFlag = false
          this.resetCodeFlag = true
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
