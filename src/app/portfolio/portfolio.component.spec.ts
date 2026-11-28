import {ComponentFixture, TestBed} from '@angular/core/testing';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { SwiperModule } from 'swiper/angular';

import {PortfolioComponent} from './portfolio.component';
import {ProjectComponent} from './project/project.component';
import {DataBackgroundDirective} from '../data-background.directive';
import {TechIconComponent} from '../shared/tech-icon/tech-icon.component';
import {TranslatePipe} from '../i18n/translate.pipe';

describe('PortfolioComponent', () => {
  let component: PortfolioComponent;
  let fixture: ComponentFixture<PortfolioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ NoopAnimationsModule, SwiperModule ],
      declarations: [ PortfolioComponent, ProjectComponent, TechIconComponent, DataBackgroundDirective, TranslatePipe ],
      schemas: [ CUSTOM_ELEMENTS_SCHEMA ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PortfolioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initially load 3 projects in renderedProjects', async () => {
    // ngOnInit is called which awaits things. 
    // Wait for the next tick to ensure projects are loaded.
    await fixture.whenStable();
    expect(component.renderedProjects.length).toBe(3);
    // Note: total hardcoded projects are 9.
    // 3 are popped, so remaining in projects array should be 6.
    expect(component.projects.length).toBe(6);
  });

  it('should load 3 more projects when loadMore is called', async () => {
    await fixture.whenStable();
    expect(component.renderedProjects.length).toBe(3);

    component.loadMore(false); // pass false to avoid scrollIntoView which might fail in jsdom

    expect(component.renderedProjects.length).toBe(6);
    expect(component.projects.length).toBe(3);

    component.loadMore(false);

    expect(component.renderedProjects.length).toBe(9);
    expect(component.projects.length).toBe(0);
  });

  it('should render lox full-color LLVM icon and light-mode contrast class on GitHub links', async () => {
    await fixture.whenStable();
    fixture.detectChanges();

    const lox = component.renderedProjects.find(p => p.name === 'lox');
    expect(lox).toBeTruthy();

    const llvmImg: HTMLImageElement | null = fixture.nativeElement.querySelector('img[alt="LLVM"]');
    expect(llvmImg).toBeTruthy();
    expect(llvmImg!.getAttribute('src')).toBe('/assets/img/tech/llvm.webp');
    expect(llvmImg!.classList.contains('invert')).toBeFalse();

    const githubImg: HTMLImageElement | null = fixture.nativeElement.querySelector('img[alt="GitHub"]');
    expect(githubImg).toBeTruthy();
    expect(githubImg!.classList.contains('invert')).toBeTrue();
    expect(githubImg!.classList.contains('dark:invert-0')).toBeTrue();
  });
});
