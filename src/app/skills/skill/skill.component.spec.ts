import {ComponentFixture, TestBed} from '@angular/core/testing';

import {SkillComponent} from './skill.component';
import {TechIconComponent} from '../../shared/tech-icon/tech-icon.component';

describe('SkillComponent', () => {
  let component: SkillComponent;
  let fixture: ComponentFixture<SkillComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SkillComponent, TechIconComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SkillComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
