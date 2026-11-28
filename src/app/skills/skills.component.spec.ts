import {ComponentFixture, TestBed} from '@angular/core/testing';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

import {SkillsComponent} from './skills.component';

describe('SkillsComponent', () => {
  let component: SkillsComponent;
  let fixture: ComponentFixture<SkillsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SkillsComponent ],
      schemas: [ CUSTOM_ELEMENTS_SCHEMA ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SkillsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should use h2 for Main technologies heading and not render Soft skills', () => {
    const el = fixture.nativeElement as HTMLElement;
    const h2 = el.querySelector('h2#skills');
    expect(h2?.textContent).toContain('Main technologies');
    expect(el.textContent).not.toContain('Soft skills');
  });

  it('should render updated skills and omit removed ones', () => {
    const el = fixture.nativeElement as HTMLElement;
    const titles = Array.from(el.querySelectorAll('app-skill')).map(node => node.getAttribute('title'));
    expect(titles).toContain('TypeScript');
    expect(titles).toContain('AWS');
    expect(titles).toContain('LLVM');
    expect(titles).toContain('ZephyrRTOS');
    expect(titles).toContain('Yocto');
    expect(titles).not.toContain('Git');
    expect(titles).not.toContain('CSS3');
    expect(titles).not.toContain('MySQL');
    expect(titles).not.toContain('JavaScript');
    expect(titles).not.toContain('Haskell');
    expect(el.textContent).toContain('runtime');

    const zephyrNode = el.querySelector('app-skill[title="ZephyrRTOS"]');
    const yoctoNode = el.querySelector('app-skill[title="Yocto"]');
    const llvmNode = el.querySelector('app-skill[title="LLVM"]');
    expect(zephyrNode?.getAttribute('icon')).toBe('/assets/img/tech/zephyr.svg');
    expect(zephyrNode?.getAttribute('iconType')).toBe('img');
    expect(yoctoNode?.getAttribute('icon')).toBe('/assets/img/tech/yocto.svg');
    expect(yoctoNode?.getAttribute('iconType')).toBe('img');
    expect(llvmNode?.getAttribute('icon')).toBe('/assets/img/tech/llvm.webp');
    expect(llvmNode?.getAttribute('iconType')).toBe('img');
  });
});
