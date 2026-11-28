import {Inject, Injectable, PLATFORM_ID} from '@angular/core';
import {isPlatformBrowser} from '@angular/common';
import {BehaviorSubject} from 'rxjs';
import {EN_TRANSLATIONS, TranslationDict, TranslationKey} from './en';
import {DE_TRANSLATIONS} from './de';
import {ES_TRANSLATIONS} from './es';

export type Language = 'en' | 'de' | 'es';

export interface LanguageOption {
  code: Language;
  label: string;
}

export const SUPPORTED_LANGUAGES: readonly LanguageOption[] = [
  {code: 'en', label: 'English'},
  {code: 'de', label: 'Deutsch'},
  {code: 'es', label: 'Español'}
];

const TRANSLATIONS: Record<Language, TranslationDict> = {
  en: EN_TRANSLATIONS,
  de: DE_TRANSLATIONS,
  es: ES_TRANSLATIONS
};

@Injectable({
  providedIn: 'root'
})
export class I18nService {
  public static readonly STORAGE_KEY = 'lang';
  public static readonly QUERY_PARAM = 'lang';

  public readonly lang$ = new BehaviorSubject<Language>('en');

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    if (isPlatformBrowser(this.platformId)) {
      const initial = this.resolveInitialLanguage(
        typeof window !== 'undefined' ? window.location.search : '',
        this.readSavedLanguage(),
        this.readBrowserLanguages()
      );
      this.lang$.next(initial);
      this.applyDocumentMetadata(initial);
    }
  }

  public get currentLang(): Language {
    return this.lang$.value;
  }

  public setLang(lang: Language, updateUrl: boolean = true): void {
    if (!this.isSupported(lang)) {
      return;
    }

    if (this.lang$.value !== lang) {
      this.lang$.next(lang);
    }

    if (isPlatformBrowser(this.platformId)) {
      try {
        localStorage.setItem(I18nService.STORAGE_KEY, lang);
      } catch {
        // Ignore storage restrictions in private browsing modes
      }
      if (updateUrl) {
        this.updateUrlQueryParam(lang);
      }
      this.applyDocumentMetadata(lang);
    }
  }

  public resolveInitialLanguage(
    search: string,
    savedLang: string | null,
    browserLanguages: readonly string[]
  ): Language {
    const queryLang = this.parseQueryParamLang(search);
    if (queryLang) {
      return queryLang;
    }

    if (savedLang && this.isSupported(savedLang)) {
      return savedLang;
    }

    for (const locale of browserLanguages) {
      const matched = this.matchBrowserLocale(locale);
      if (matched) {
        return matched;
      }
    }

    return 'en';
  }

  public t(key: TranslationKey | string, params?: Record<string, string | number>): string {
    const dict = TRANSLATIONS[this.lang$.value] as Record<string, string>;
    const fallback = EN_TRANSLATIONS as Record<string, string>;
    let text = dict[key] ?? fallback[key] ?? key;

    if (params) {
      for (const [paramKey, paramValue] of Object.entries(params)) {
        text = text.replace(`{${paramKey}}`, String(paramValue));
      }
    }

    return text;
  }

  private parseQueryParamLang(search: string): Language | null {
    if (!search) {
      return null;
    }
    try {
      const params = new URLSearchParams(search);
      const raw = params.get(I18nService.QUERY_PARAM)?.trim().toLowerCase();
      return raw && this.isSupported(raw) ? raw : null;
    } catch {
      return null;
    }
  }

  private matchBrowserLocale(locale: string): Language | null {
    if (!locale) {
      return null;
    }
    const base = locale.trim().toLowerCase().split(/[-_]/)[0];
    return this.isSupported(base) ? base : null;
  }

  private readSavedLanguage(): Language | null {
    try {
      const stored = localStorage.getItem(I18nService.STORAGE_KEY);
      return stored && this.isSupported(stored) ? stored : null;
    } catch {
      return null;
    }
  }

  private readBrowserLanguages(): readonly string[] {
    if (typeof navigator === 'undefined') {
      return [];
    }
    if (Array.isArray(navigator.languages) && navigator.languages.length > 0) {
      return navigator.languages;
    }
    return navigator.language ? [navigator.language] : [];
  }

  private updateUrlQueryParam(lang: Language): void {
    if (typeof window === 'undefined' || !window.history?.replaceState) {
      return;
    }
    try {
      const url = new URL(window.location.href);
      url.searchParams.set(I18nService.QUERY_PARAM, lang);
      window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash);
    } catch {
      // Ignore history API restrictions
    }
  }

  private isSupported(value: string): value is Language {
    return value === 'en' || value === 'de' || value === 'es';
  }

  private applyDocumentMetadata(lang: Language): void {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
      document.title = this.t('meta.title');
    }
  }
}
