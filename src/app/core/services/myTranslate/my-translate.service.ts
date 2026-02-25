import { CheckplateformService } from './../../../shared/services/checkplateform/checkplateform.service';
import { inject, Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core'
@Injectable({
  providedIn: 'root',
})
export class MyTranslateService {
  checkplateformService: CheckplateformService = inject(CheckplateformService)
  constructor() {
    let defaultLang: string = 'en'

    if (this.checkplateformService.chekIsPlateFormBrowser()) {
      if (localStorage.getItem('lang') != null) {
        defaultLang = localStorage.getItem('lang')!;
      }
      this.translateService.setFallbackLang(defaultLang)
      this.translateService.use(defaultLang)
      this.changeDirection(defaultLang)
    }


  }

  translateService: TranslateService = inject(TranslateService)
  changeLang(lang: string) {
    localStorage.setItem('lang', lang);
    this.translateService.setFallbackLang(lang);
    this.translateService.use(lang);
    this.changeDirection(lang)
  }
  changeDirection(lang: string) {
    document.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }
}
