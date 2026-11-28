import {ComponentFixture, TestBed} from '@angular/core/testing';

import {LanguageSelectorComponent} from './language-selector.component';
import {I18nService} from '../../i18n/i18n.service';
import {TranslatePipe} from '../../i18n/translate.pipe';

describe('LanguageSelectorComponent', () => {
  let component: LanguageSelectorComponent;
  let fixture: ComponentFixture<LanguageSelectorComponent>;
  let i18n: I18nService;
  const originalUrl = window.location.pathname + window.location.search + window.location.hash;

  beforeEach(async () => {
    localStorage.removeItem(I18nService.STORAGE_KEY);
    await TestBed.configureTestingModule({
      declarations: [LanguageSelectorComponent, TranslatePipe]
    }).compileComponents();

    i18n = TestBed.inject(I18nService);
    i18n.setLang('en', false);
  });

  afterEach(() => {
    i18n.setLang('en', false);
    localStorage.removeItem(I18nService.STORAGE_KEY);
    window.history.replaceState(window.history.state, '', originalUrl);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LanguageSelectorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create and show only flag trigger with arrow indicator and English tooltip by default', () => {
    expect(component).toBeTruthy();
    const trigger: HTMLButtonElement | null = fixture.nativeElement.querySelector('button[aria-haspopup="listbox"]');
    expect(trigger).toBeTruthy();
    expect(trigger!.getAttribute('title')).toBe('English');
    expect(trigger!.querySelector('svg')).toBeTruthy();
    const arrow = trigger!.querySelector('.material-icons');
    expect(arrow?.textContent?.trim()).toBe('expand_more');
  });

  it('should open dropdown with USA, Germany, and Mexico flags and tooltips English, Deutsch, Español', () => {
    const trigger: HTMLButtonElement = fixture.nativeElement.querySelector('button[aria-haspopup="listbox"]');
    trigger.click();
    fixture.detectChanges();

    const options = Array.from(fixture.nativeElement.querySelectorAll('button[role="option"]')) as HTMLButtonElement[];
    expect(options.length).toBe(3);
    expect(options.map(btn => btn.getAttribute('title'))).toEqual(['English', 'Deutsch', 'Español']);
    expect(options.every(btn => btn.querySelector('svg') !== null)).toBeTrue();

    const tooltips = Array.from(fixture.nativeElement.querySelectorAll('button[role="option"] [role="tooltip"]'))
      .map(el => (el as HTMLElement).textContent?.trim());
    expect(tooltips).toEqual(['English', 'Deutsch', 'Español']);
  });

  it('should switch language when clicking an option and close dropdown', () => {
    component.toggle();
    fixture.detectChanges();

    const options = fixture.nativeElement.querySelectorAll('button[role="option"]') as NodeListOf<HTMLButtonElement>;
    options[2].click(); // Español
    fixture.detectChanges();

    expect(i18n.currentLang).toBe('es');
    expect(component.isOpen).toBeFalse();
    expect(localStorage.getItem(I18nService.STORAGE_KEY)).toBe('es');
    expect(new URLSearchParams(window.location.search).get('lang')).toBe('es');

    const trigger: HTMLButtonElement = fixture.nativeElement.querySelector('button[aria-haspopup="listbox"]');
    expect(trigger.getAttribute('title')).toBe('Español');
  });

  it('should open upward with expand_less arrow when dropUp is true', () => {
    component.dropUp = true;
    component.toggle();
    fixture.detectChanges();

    const arrow = fixture.nativeElement.querySelector('button[aria-haspopup="listbox"] .material-icons');
    expect(arrow?.textContent?.trim()).toBe('expand_less');
    expect(arrow?.classList.contains('rotate-180')).toBeTrue();

    const listbox: HTMLElement | null = fixture.nativeElement.querySelector('[role="listbox"]');
    expect(listbox).toBeTruthy();
    expect(listbox!.classList.contains('bottom-full')).toBeTrue();
  });
});
