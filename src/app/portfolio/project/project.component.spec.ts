import {ComponentFixture, TestBed} from '@angular/core/testing';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

import {ProjectComponent} from './project.component';
import {IconType} from './Technology';
import {TechIconComponent} from '../../shared/tech-icon/tech-icon.component';
import {TranslatePipe} from '../../i18n/translate.pipe';

describe('ProjectComponent', () => {
  let component: ProjectComponent;
  let fixture: ComponentFixture<ProjectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ NoopAnimationsModule ],
      declarations: [ ProjectComponent, TechIconComponent, TranslatePipe ],
      schemas: [ CUSTOM_ELEMENTS_SCHEMA ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProjectComponent);
    component = fixture.componentInstance;
    component.projectData = { imgUrls: [], techStack: [], tags: [], links: [] } as any;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should start with descriptionAnimationState as closed', () => {
    expect(component.descriptionAnimationState).toBe('closed');
  });

  it('should toggle descriptionAnimationState on toggleDescriptionAnimation()', () => {
    // Reset animationChangedAt so the 500ms debounce doesn't block the test
    component.animationChangedAt = new Date(new Date().getTime() - 1000);
    
    component.toggleDescriptionAnimation();
    expect(component.descriptionAnimationState).toBe('open');

    component.animationChangedAt = new Date(new Date().getTime() - 1000);
    component.toggleDescriptionAnimation();
    expect(component.descriptionAnimationState).toBe('closed');
  });

  it('should render tech iconClass when provided and omit extra classes when absent', () => {
    const localFixture = TestBed.createComponent(ProjectComponent);
    const localComponent = localFixture.componentInstance;
    localComponent.projectData = {
      name: 'lox',
      imgUrls: [],
      techStack: [
        { name: 'C++', icon: '/assets/img/tech/c++.webp', iconType: IconType.img },
        { name: 'LLVM', icon: '/assets/img/tech/llvm.svg', iconType: IconType.img, iconClass: 'invert dark:invert-0' }
      ],
      tags: [],
      links: [],
      description: '',
      skills: '',
      years: '2026'
    };
    localFixture.detectChanges();

    const cppImg: HTMLImageElement | null = localFixture.nativeElement.querySelector('img[alt="C++"]');
    const llvmImg: HTMLImageElement | null = localFixture.nativeElement.querySelector('img[alt="LLVM"]');

    expect(cppImg).toBeTruthy();
    expect(cppImg!.classList.contains('invert')).toBeFalse();
    expect(cppImg!.classList.contains('dark:invert-0')).toBeFalse();

    expect(llvmImg).toBeTruthy();
    expect(llvmImg!.classList.contains('invert')).toBeTrue();
    expect(llvmImg!.classList.contains('dark:invert-0')).toBeTrue();
  });
});
