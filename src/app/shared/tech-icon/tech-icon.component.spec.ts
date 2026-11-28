import {ComponentFixture, TestBed} from '@angular/core/testing';

import {TechIconComponent} from './tech-icon.component';

describe('TechIconComponent', () => {
  let component: TechIconComponent;
  let fixture: ComponentFixture<TechIconComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TechIconComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TechIconComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should render an img element with size and custom iconClass', () => {
    component.icon = '/assets/img/tech/yocto.svg';
    component.iconType = 'img';
    component.label = 'Yocto';
    component.size = 'lg';
    component.iconClass = 'custom-cls';
    fixture.detectChanges();

    const img: HTMLImageElement | null = fixture.nativeElement.querySelector('img');
    expect(img).toBeTruthy();
    expect(img!.getAttribute('src')).toBe('/assets/img/tech/yocto.svg');
    expect(img!.getAttribute('alt')).toBe('Yocto');
    expect(img!.getAttribute('width')).toBe('48');
    expect(img!.getAttribute('height')).toBe('48');
    expect(img!.classList.contains('w-12')).toBeTrue();
    expect(img!.classList.contains('object-contain')).toBeTrue();
    expect(img!.classList.contains('custom-cls')).toBeTrue();
  });

  it('should render a devicon class element with aria-label', () => {
    component.icon = 'devicon-go-plain colored';
    component.iconType = 'class';
    component.label = 'Go';
    component.size = 'sm';
    fixture.detectChanges();

    const el: HTMLElement | null = fixture.nativeElement.querySelector('i');
    expect(el).toBeTruthy();
    expect(el!.classList.contains('devicon-go-plain')).toBeTrue();
    expect(el!.classList.contains('text-2xl')).toBeTrue();
    expect(el!.getAttribute('aria-label')).toBe('Go');
  });

  it('should render a material-icon element', () => {
    component.icon = 'memory';
    component.iconType = 'material-icon';
    component.label = 'Embedded';
    component.size = 'lg';
    fixture.detectChanges();

    const span: HTMLElement | null = fixture.nativeElement.querySelector('span.material-icons');
    expect(span).toBeTruthy();
    expect(span!.textContent?.trim()).toBe('memory');
    expect(span!.classList.contains('text-4xl')).toBeTrue();
  });

  it('should render fallback text when icon is missing and showFallbackText is true', () => {
    component.icon = undefined;
    component.label = 'Website';
    component.showFallbackText = true;
    fixture.detectChanges();

    const span: HTMLElement | null = fixture.nativeElement.querySelector('span');
    expect(span).toBeTruthy();
    expect(span!.textContent?.trim()).toBe('Website');
  });
});
