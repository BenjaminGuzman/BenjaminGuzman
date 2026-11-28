import {ComponentFixture, TestBed} from '@angular/core/testing';
import {NoopAnimationsModule} from '@angular/platform-browser/animations';

import {OpenSourceComponent} from './open-source.component';
import {TechIconComponent} from '../shared/tech-icon/tech-icon.component';
import {TranslatePipe} from '../i18n/translate.pipe';
import {I18nService} from '../i18n/i18n.service';

describe('OpenSourceComponent', () => {
  let component: OpenSourceComponent;
  let fixture: ComponentFixture<OpenSourceComponent>;
  let i18n: I18nService;

  beforeEach(async () => {
    localStorage.removeItem(I18nService.STORAGE_KEY);
    await TestBed.configureTestingModule({
      imports: [NoopAnimationsModule],
      declarations: [OpenSourceComponent, TechIconComponent, TranslatePipe]
    }).compileComponents();
    i18n = TestBed.inject(I18nService);
    i18n.setLang('en');
  });

  afterEach(() => {
    i18n.setLang('en');
    localStorage.removeItem(I18nService.STORAGE_KEY);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OpenSourceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render heading as h3 inside Experience section and translate across languages', () => {
    const h3: HTMLElement | null = fixture.nativeElement.querySelector('h3#opensource');
    expect(h3).toBeTruthy();
    expect(h3!.textContent).toContain('Notable Open Source Contributions');

    i18n.setLang('es');
    fixture.detectChanges();
    expect(h3!.textContent).toContain('Contribuciones Destacadas de Código Abierto');

    i18n.setLang('de');
    fixture.detectChanges();
    expect(h3!.textContent).toContain('Bedeutende Open-Source-Beiträge');
  });

  it('should display concise story bullet points without PR lists or tag chips', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('EmbeddedOS Research Foundation');
    expect(el.textContent).toContain('EoS');
    expect(el.textContent).toContain('CMakePresets');
    expect(el.textContent).toContain('Sep 2026 - Oct 2026');
    expect(el.textContent).toContain('ebuild');
    expect(el.textContent).toContain('Docker Compose');

    const bullets = el.querySelectorAll('ul li');
    expect(bullets.length).toBe(6);
    expect(el.textContent).not.toContain('PR #');
    expect(el.querySelectorAll('.rounded-full').length).toBe(0);

    const hrefs = Array.from(el.querySelectorAll('a')).map(a => a.getAttribute('href'));
    expect(hrefs).toEqual([
      'https://github.com/embeddedos-org/eos',
      'https://github.com/embeddedos-org/ebuild',
      'https://github.com/docker/compose'
    ]);
  });
});
