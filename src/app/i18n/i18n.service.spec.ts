import {TestBed} from '@angular/core/testing';
import {I18nService} from './i18n.service';
import {EN_TRANSLATIONS} from './en';
import {DE_TRANSLATIONS} from './de';
import {ES_TRANSLATIONS} from './es';

describe('I18nService', () => {
  let service: I18nService;
  const originalUrl = window.location.pathname + window.location.search + window.location.hash;

  beforeEach(() => {
    localStorage.removeItem(I18nService.STORAGE_KEY);
    TestBed.configureTestingModule({});
    service = TestBed.inject(I18nService);
    service.setLang('en', false);
  });

  afterEach(() => {
    service.setLang('en', false);
    localStorage.removeItem(I18nService.STORAGE_KEY);
    window.history.replaceState(window.history.state, '', originalUrl);
  });

  it('should switch across EN, DE, ES and update the ?lang query param', () => {
    expect(service.currentLang).toBe('en');
    expect(service.t('nav.about')).toBe(EN_TRANSLATIONS['nav.about']);

    service.setLang('de');
    expect(service.currentLang).toBe('de');
    expect(service.t('nav.about')).toBe(DE_TRANSLATIONS['nav.about']);
    expect(document.documentElement.lang).toBe('de');
    expect(new URLSearchParams(window.location.search).get('lang')).toBe('de');

    service.setLang('es');
    expect(service.currentLang).toBe('es');
    expect(service.t('nav.about')).toBe(ES_TRANSLATIONS['nav.about']);
    expect(document.documentElement.lang).toBe('es');
    expect(new URLSearchParams(window.location.search).get('lang')).toBe('es');
  });

  it('should prioritize ?lang query param, then localStorage, then browser navigator languages, then en', () => {
    // Query param wins over everything
    expect(service.resolveInitialLanguage('?lang=de', 'es', ['en-US'])).toBe('de');
    expect(service.resolveInitialLanguage('?foo=1&lang=ES', 'de', ['en-US'])).toBe('es');

    // Invalid query param falls through to saved localStorage
    expect(service.resolveInitialLanguage('?lang=fr', 'de', ['es-MX'])).toBe('de');

    // Saved localStorage wins over browser languages
    expect(service.resolveInitialLanguage('', 'es', ['de-DE'])).toBe('es');

    // Browser languages auto-detect when no query param or saved preference
    expect(service.resolveInitialLanguage('', null, ['es-MX', 'en-US'])).toBe('es');
    expect(service.resolveInitialLanguage('', null, ['de-AT'])).toBe('de');
    expect(service.resolveInitialLanguage('', null, ['fr-FR', 'de-DE'])).toBe('de');

    // Fallback to English for unsupported browser locales
    expect(service.resolveInitialLanguage('', null, ['ja-JP', 'fr-FR'])).toBe('en');
    expect(service.resolveInitialLanguage('', null, [])).toBe('en');
  });

  it('should interpolate template parameters', () => {
    expect(service.t('footer.form.maxLength', {max: 100})).toBe('Maximum length is 100');
    service.setLang('de', false);
    expect(service.t('footer.form.maxLength', {max: 100})).toBe('Maximale Länge ist 100');
    service.setLang('es', false);
    expect(service.t('footer.form.maxLength', {max: 100})).toBe('La longitud máxima es 100');
  });

  it('should have identical translation keys across EN, DE, and ES dictionaries', () => {
    const enKeys = Object.keys(EN_TRANSLATIONS).sort();
    expect(Object.keys(DE_TRANSLATIONS).sort()).toEqual(enKeys);
    expect(Object.keys(ES_TRANSLATIONS).sort()).toEqual(enKeys);
  });
});
