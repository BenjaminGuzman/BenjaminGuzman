import {ChangeDetectorRef, OnDestroy, Pipe, PipeTransform} from '@angular/core';
import {Subscription} from 'rxjs';
import {I18nService, Language} from './i18n.service';

@Pipe({
  name: 't',
  pure: false
})
export class TranslatePipe implements PipeTransform, OnDestroy {
  private lastKey?: string;
  private lastLang?: Language;
  private lastParamsKey?: string;
  private lastValue: string = '';
  private subscription: Subscription;

  constructor(private i18n: I18nService, private cdr: ChangeDetectorRef) {
    this.subscription = this.i18n.lang$.subscribe(() => {
      this.lastLang = undefined;
      this.cdr.markForCheck();
    });
  }

  public transform(key: string | undefined | null, params?: Record<string, string | number>): string {
    if (!key) {
      return '';
    }

    const currentLang = this.i18n.currentLang;
    const paramsKey = params ? JSON.stringify(params) : '';

    if (key === this.lastKey && currentLang === this.lastLang && paramsKey === this.lastParamsKey) {
      return this.lastValue;
    }

    this.lastKey = key;
    this.lastLang = currentLang;
    this.lastParamsKey = paramsKey;
    this.lastValue = this.i18n.t(key, params);

    return this.lastValue;
  }

  public ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
