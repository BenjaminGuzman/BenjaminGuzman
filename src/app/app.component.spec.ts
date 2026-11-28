import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { AppComponent } from './app.component';
import { NavService } from './nav/nav.service';
import { TranslatePipe } from './i18n/translate.pipe';
import { I18nService } from './i18n/i18n.service';
import { Component } from '@angular/core';

// Mock components to satisfy Angular's view children and template parsing
@Component({ selector: 'app-nav', template: '' })
class MockNavComponent {}

@Component({ selector: 'app-social-media', template: '' })
class MockSocialMediaComponent {}

@Component({ selector: 'app-portfolio', template: '' })
class MockPortfolioComponent {
  showProjects() {}
}

@Component({ selector: 'app-papers', template: '' })
class MockPapersComponent {}

@Component({ selector: 'app-experience', template: '' })
class MockExperienceComponent {}

@Component({ selector: 'app-skills', template: '' })
class MockSkillsComponent {}

@Component({ selector: 'app-footer', template: '' })
class MockFooterComponent {}

@Component({ selector: 'app-matrix-animation', template: '' })
class MockMatrixAnimationComponent {}

describe('AppComponent', () => {
  beforeEach(async () => {
    sessionStorage.removeItem(AppComponent.MATRIX_SHOWN_KEY);
    const navServiceSpy = jasmine.createSpyObj('NavService', ['setActiveFragment']);

    await TestBed.configureTestingModule({
      imports: [
        RouterTestingModule
      ],
      declarations: [
        AppComponent,
        TranslatePipe,
        MockNavComponent,
        MockSocialMediaComponent,
        MockPortfolioComponent,
        MockPapersComponent,
        MockExperienceComponent,
        MockSkillsComponent,
        MockFooterComponent,
        MockMatrixAnimationComponent
      ],
      providers: [
        { provide: NavService, useValue: navServiceSpy }
      ]
    }).compileComponents();

    TestBed.inject(I18nService).setLang('en', false);
  });

  afterEach(() => {
    sessionStorage.removeItem(AppComponent.MATRIX_SHOWN_KEY);
    localStorage.removeItem(I18nService.STORAGE_KEY);
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should show matrix animation on first visit and record it in sessionStorage', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const app = fixture.componentInstance;
    expect(app.showMatrixOnInit).toBeTrue();
    expect(sessionStorage.getItem(AppComponent.MATRIX_SHOWN_KEY)).toBe('true');
  });

  it('should skip matrix animation on subsequent visits in the same session and show projects immediately', () => {
    sessionStorage.setItem(AppComponent.MATRIX_SHOWN_KEY, 'true');
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    const showProjectsSpy = spyOn(app.portfolio, 'showProjects');

    fixture.detectChanges();

    expect(app.showMatrixOnInit).toBeFalse();
    expect(showProjectsSpy).toHaveBeenCalled();
  });

  it('should notify portfolio when matrix animation ends', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const app = fixture.componentInstance;
    const showProjectsSpy = spyOn(app.portfolio, 'showProjects');
    app.onMatrixAnimationEnd();
    expect(showProjectsSpy).toHaveBeenCalled();
  });

  it('should render benjamin guzman name and accessible scroll button', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Benjamín Guzmán');
    expect(compiled.querySelector('main button')?.getAttribute('aria-label')).toBe('Scroll to portfolio');
  });
});
