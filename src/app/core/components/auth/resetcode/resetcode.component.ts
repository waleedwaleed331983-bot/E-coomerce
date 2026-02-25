import { Component, inject, signal, WritableSignal } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../../services/auth/auth.service';
import { ResetnewpasswordComponent } from '../resetnewpassword/resetnewpassword.component';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-resetcode',
  imports: [ReactiveFormsModule,ResetnewpasswordComponent,TranslatePipe],
  templateUrl: './resetcode.component.html',
  styleUrl: './resetcode.component.scss',
})
export class ResetcodeComponent {

  isLoading: WritableSignal<boolean> = signal<boolean>(false)
  errMsg: WritableSignal<string> = signal<string>('')
  authService: AuthService = inject(AuthService)
  resetCodeForm: FormGroup = new FormGroup({
    resetCode: new FormControl(null, [Validators.required, Validators.pattern(/^[0-9]{6}$/)])
  })
  resetNewPasswordFlag: boolean = false
  resetCodeFlag: boolean = true
  submitResetCodeForm() {
    this.isLoading.set(true)
    if (this.resetCodeForm.valid) {
      console.log(this.resetCodeForm.value);
      this.authService.virifyResetCode(this.resetCodeForm.value).subscribe({
        next: res => {
          this.isLoading.set(false)
          console.log(res);
          this.resetCodeFlag = false
          this.resetNewPasswordFlag = true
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
