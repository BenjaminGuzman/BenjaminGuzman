import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ReactiveFormsModule } from '@angular/forms';

import { FooterComponent } from './footer.component';
import { TranslatePipe } from '../i18n/translate.pipe';
import { LanguageSelectorComponent } from '../shared/language-selector/language-selector.component';
import { I18nService } from '../i18n/i18n.service';

describe('FooterComponent', () => {
  let component: FooterComponent;
  let fixture: ComponentFixture<FooterComponent>;
  let i18n: I18nService;

  beforeEach(async () => {
    localStorage.removeItem(I18nService.STORAGE_KEY);
    await TestBed.configureTestingModule({
      imports: [ HttpClientTestingModule, ReactiveFormsModule ],
      declarations: [ FooterComponent, TranslatePipe, LanguageSelectorComponent ],
      schemas: [ CUSTOM_ELEMENTS_SCHEMA ]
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

  it('should render language selector at the far right of the copyright bar and translate error messages', () => {
    const copyrightBar = fixture.nativeElement.querySelector('footer + div') as HTMLElement;
    expect(copyrightBar).toBeTruthy();
    expect(copyrightBar.textContent).toContain('Copyright');
    expect(copyrightBar.querySelector('app-language-selector')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('footer app-language-selector')).toBeNull();

    i18n.setLang('de');
    const nameControl = component.formControls.name;
    nameControl.markAsDirty();
    nameControl.setValue('a'.repeat(101));
    expect(component.getErrorMsg(nameControl, 'name')).toBe('Maximale Länge ist 100');

    i18n.setLang('es');
    expect(component.getErrorMsg(nameControl, 'name')).toBe('La longitud máxima es 100');
  });
});
