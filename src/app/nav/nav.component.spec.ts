import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

import { NavComponent } from './nav.component';
import { TranslatePipe } from '../i18n/translate.pipe';
import { I18nService } from '../i18n/i18n.service';

describe('NavComponent', () => {
  let component: NavComponent;
  let fixture: ComponentFixture<NavComponent>;
  let i18n: I18nService;

  beforeEach(async () => {
    localStorage.removeItem(I18nService.STORAGE_KEY);
    await TestBed.configureTestingModule({
      imports: [ NoopAnimationsModule ],
      declarations: [ NavComponent, TranslatePipe ]
    })
    .compileComponents();
    i18n = TestBed.inject(I18nService);
    i18n.setLang('en');
  });

  afterEach(() => {
    i18n.setLang('en');
    localStorage.removeItem(I18nService.STORAGE_KEY);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NavComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should toggle menuAnimationState between closed and open on toggleNavMenu', () => {
    expect(component.menuAnimationState).toBe('closed');
    component.toggleNavMenu();
    expect(component.menuAnimationState).toBe('open');
    component.toggleNavMenu();
    expect(component.menuAnimationState).toBe('closed');
  });

  it('should expose aria-labels on icon-only navbar buttons and update on toggle', () => {
    const rightGroup = fixture.nativeElement.querySelector('header > div:last-child') as HTMLElement;
    const directButtons = Array.from(rightGroup.children).filter(el => el.tagName === 'BUTTON') as HTMLButtonElement[];
    expect(directButtons.length).toBe(2);

    const themeBtn = directButtons[0];
    const menuBtn = directButtons[1];

    expect(themeBtn.getAttribute('aria-label')).toBe('Switch to light mode');
    expect(themeBtn.getAttribute('title')).toBe('Experimental!');
    expect(menuBtn.getAttribute('aria-label')).toBe('Open navigation menu');
    expect(menuBtn.getAttribute('aria-expanded')).toBe('false');

    component.toggleDarkMode();
    component.toggleNavMenu();
    fixture.detectChanges();

    expect(themeBtn.getAttribute('aria-label')).toBe('Switch to dark mode');
    expect(menuBtn.getAttribute('aria-label')).toBe('Close navigation menu');
    expect(menuBtn.getAttribute('aria-expanded')).toBe('true');

    // Restore default dark theme
    component.toggleDarkMode();
  });

  it('should not render language selector in the header and still translate nav links', () => {
    expect(fixture.nativeElement.querySelector('header app-language-selector')).toBeNull();

    i18n.setLang('es');
    fixture.detectChanges();
    const links = Array.from(fixture.nativeElement.querySelectorAll('header nav a') as NodeListOf<HTMLAnchorElement>)
      .map(a => a.textContent?.trim());
    expect(links).toContain('Portafolio');
    expect(links).toContain('Experiencia');
  });

  it('should not include Open Source in the navbar (it belongs under Experience)', () => {
    const links = Array.from(fixture.nativeElement.querySelectorAll('header nav a') as NodeListOf<HTMLAnchorElement>)
      .map(a => a.textContent?.trim());
    expect(links).not.toContain('Open Source');
    const expIdx = links.indexOf('Experience');
    expect(expIdx).toBeGreaterThan(-1);
    expect(links[expIdx + 1]).toBe('Skills');
  });
});
