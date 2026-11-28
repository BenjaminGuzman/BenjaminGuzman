import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

import { NavComponent } from './nav.component';

describe('NavComponent', () => {
  let component: NavComponent;
  let fixture: ComponentFixture<NavComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ NoopAnimationsModule ],
      declarations: [ NavComponent ]
    })
    .compileComponents();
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
    const buttons = fixture.nativeElement.querySelectorAll('header button') as NodeListOf<HTMLButtonElement>;
    expect(buttons.length).toBe(2);

    const themeBtn = buttons[0];
    const menuBtn = buttons[1];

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
});
