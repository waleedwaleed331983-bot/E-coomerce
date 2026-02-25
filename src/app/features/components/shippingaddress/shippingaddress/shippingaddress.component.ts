import { OrderService } from './../../../services/order/order.service';
import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth/auth.service';
import { TranslatePipe } from '@ngx-translate/core';
import { CartService } from '../../../services/cart/cart.service';
import { CheckplateformService } from '../../../../shared/services/checkplateform/checkplateform.service';

@Component({
  selector: 'app-shippingaddress',
  imports: [ReactiveFormsModule, TranslatePipe],
  templateUrl: './shippingaddress.component.html',
  styleUrl: './shippingaddress.component.scss',
})
export class ShippingaddressComponent implements OnInit {
  activatedRoute: ActivatedRoute = inject(ActivatedRoute)
  cartService: CartService = inject(CartService);
  cartId: WritableSignal<string> = signal<string>('')
  router: Router = inject(Router)
  authService: AuthService = inject(AuthService);
  userData: WritableSignal<any> = signal<any>('')
  // cartService: CartService = inject(CartService);
  fb: FormBuilder = inject(FormBuilder)
  orderService: OrderService = inject(OrderService)
  shippingAddressForm: FormGroup = this.fb.group({
    details: [null, [Validators.required, Validators.minLength(10)]],
    phone: [null, [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)]],
    city: [null, [Validators.required, Validators.minLength(4)]]
  })

  check: CheckplateformService = inject(CheckplateformService)

  ngOnInit(): void {

    if (this.check.chekIsPlateFormBrowser()) {
      this.getLoggedUserCart()
    }

  }

  getLoggedUserCart() {
    this.cartService.getLoggedUserCart().subscribe(res => {
      this.cartId.set(res.data._id)
      console.log(this.cartId());

    })
  }


  submitShippingAddressForm() {

    if (this.shippingAddressForm.valid) {

      this.orderService.creatCashOrder(this.cartId(), this.shippingAddressForm.value).subscribe(res => {
        console.log(this.cartId());
        this.router.navigate([`allorders/${this.authService.decodeUserData()}`])
      })

    }

    console.log(this.shippingAddressForm.value);

  }

  submitShippingAddressFormOnline() {

    if (this.shippingAddressForm.valid) {
      this.activatedRoute.paramMap.subscribe({
        next: data => {
          this.orderService.checkOutSession(this.shippingAddressForm.value , data.get('id')!).subscribe(res => {
            console.log(res);
            window.open(res.session.url,'_self')
          })
        }
      })
    }
  }

}
