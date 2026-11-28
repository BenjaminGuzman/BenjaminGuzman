import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ReactiveFormsModule } from '@angular/forms';

import { FooterComponent } from './footer.component';

describe('FooterComponent', () => {
  let component: FooterComponent;
  let fixture: ComponentFixture<FooterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ HttpClientTestingModule, ReactiveFormsModule ],
      declarations: [ FooterComponent ],
      schemas: [ CUSTOM_ELEMENTS_SCHEMA ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FooterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should enforce name maxLength of 100', () => {
    const nameControl = component.formControls.name;
    nameControl.markAsDirty();
    nameControl.setValue('a'.repeat(100));
    expect(nameControl.valid).toBeTrue();

    nameControl.setValue('a'.repeat(101));
    expect(nameControl.hasError('maxlength')).toBeTrue();
    expect(component.getErrorMsg(nameControl, 'name')).toBe('Maximum length is 100');

    const nameInput = fixture.nativeElement.querySelector('#name') as HTMLInputElement;
    expect(nameInput.getAttribute('maxlength')).toBe('100');
  });

  it('should enforce message maxLength of 2000', () => {
    const messageControl = component.formControls.message;
    messageControl.markAsDirty();
    messageControl.setValue('a'.repeat(2000));
    expect(messageControl.valid).toBeTrue();

    messageControl.setValue('a'.repeat(2001));
    expect(messageControl.hasError('maxlength')).toBeTrue();
    expect(component.getErrorMsg(messageControl, 'message')).toBe('Maximum length is 2000');

    const messageInput = fixture.nativeElement.querySelector('#message') as HTMLTextAreaElement;
    expect(messageInput.getAttribute('maxlength')).toBe('2000');
  });
});
