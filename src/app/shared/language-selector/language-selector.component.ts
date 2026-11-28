import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  HostListener,
  Input,
  OnDestroy
} from '@angular/core';
import {Subscription} from 'rxjs';
import {I18nService, Language, LanguageOption, SUPPORTED_LANGUAGES} from '../../i18n/i18n.service';

@Component({
  selector: 'app-language-selector',
  templateUrl: './language-selector.component.html',
  styleUrls: ['./language-selector.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LanguageSelectorComponent implements OnDestroy {
  @Input()
  public dropUp: boolean = false;

  public readonly languages: readonly LanguageOption[] = SUPPORTED_LANGUAGES;
  public isOpen: boolean = false;
  public currentLang: Language;

  private subscription: Subscription;

  constructor(
    private i18n: I18nService,
    private cdr: ChangeDetectorRef,
    private elementRef: ElementRef<HTMLElement>
  ) {
    this.currentLang = this.i18n.currentLang;
    this.subscription = this.i18n.lang$.subscribe((lang: Language) => {
      this.currentLang = lang;
      this.cdr.markForCheck();
    });
  }

  public get currentOption(): LanguageOption {
    return this.languages.find(l => l.code === this.currentLang) || this.languages[0];
  }

  public toggle(): void {
    this.isOpen = !this.isOpen;
    this.cdr.markForCheck();
  }

  public select(lang: Language): void {
    this.i18n.setLang(lang);
    this.isOpen = false;
    this.cdr.markForCheck();
  }

  @HostListener('document:click', ['$event'])
  public onDocumentClick(event: Event): void {
    if (this.isOpen && !this.elementRef.nativeElement.contains(event.target as Node)) {
      this.isOpen = false;
      this.cdr.markForCheck();
    }
  }

  @HostListener('document:keydown.escape')
  public onEscape(): void {
    if (this.isOpen) {
      this.isOpen = false;
      this.cdr.markForCheck();
    }
  }

  public ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
