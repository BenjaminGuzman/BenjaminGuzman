import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Inject,
  OnInit,
  PLATFORM_ID,
  ViewChild
} from '@angular/core';
import {FragmentId, NavService} from "./nav/nav.service";
import {isPlatformBrowser} from "@angular/common";
import {PortfolioComponent} from "./portfolio/portfolio.component";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent implements OnInit, AfterViewInit {
  @ViewChild('about')
  public aboutEl: ElementRef = null as unknown as ElementRef;

  @ViewChild('portfolio', {static: true})
  public portfolio: PortfolioComponent = null as unknown as PortfolioComponent;

  @ViewChild('portfolio', {read: ElementRef})
  public portfolioEl: ElementRef = null as unknown as ElementRef;

  @ViewChild('papers', {read: ElementRef})
  public papersEl: ElementRef = null as unknown as ElementRef;

  @ViewChild('experience', {read: ElementRef})
  public experienceEl: ElementRef = null as unknown as ElementRef;

  @ViewChild('skills', {read: ElementRef})
  public skillsEl: ElementRef = null as unknown as ElementRef;

  @ViewChild('footer', {read: ElementRef})
  public footerEl: ElementRef = null as unknown as ElementRef;

  public static readonly MATRIX_SHOWN_KEY: string = 'matrixAnimationShown';

  public showMatrixOnInit: boolean = true;

  private sections: {elem: ElementRef, fragment: FragmentId}[] = [];

  private lastActiveTop: number = 0;

  /**
   * Scroll changes less than this value will be ignored
   */
  private ignoreScrollThresh: number = 0;

  constructor(
    private navService: NavService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
  }

  ngOnInit() {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    try {
      const alreadyShown = sessionStorage.getItem(AppComponent.MATRIX_SHOWN_KEY) === 'true';
      if (alreadyShown) {
        this.showMatrixOnInit = false;
        this.onMatrixAnimationEnd();
      } else {
        this.showMatrixOnInit = true;
        sessionStorage.setItem(AppComponent.MATRIX_SHOWN_KEY, 'true');
      }
    } catch {
      this.showMatrixOnInit = true;
    }
  }

  ngAfterViewInit(): void {
    // it is important that sections are placed in order. Check implementation of detectActiveFragment for details
    this.sections = [
      {elem: this.aboutEl, fragment: FragmentId.about},
      {elem: this.portfolioEl, fragment: FragmentId.portfolio},
      {elem: this.papersEl, fragment: FragmentId.papers},
      {elem: this.experienceEl, fragment: FragmentId.experience},
      {elem: this.skillsEl, fragment: FragmentId.skills},
      {elem: this.footerEl, fragment: FragmentId.footer},
    ].reverse(); // this way we check the last element in the page first

    this.ignoreScrollThresh = 50//document.documentElement.clientHeight / 2;

    if (isPlatformBrowser(this.platformId) && !window.matchMedia("only screen and (max-width: 760px)").matches) {
      // on small devices don't add scroll listener to improve performance
      window.addEventListener("scroll", () => this.detectActiveFragment());
    }
  }

  public detectActiveFragment() {
    const top = window.scrollY;

    if (Math.abs(this.lastActiveTop - top) < this.ignoreScrollThresh) // ignore small changes in scroll position
      return;

    this.lastActiveTop = top;

    for (const section of this.sections) {
      const sectionRect: DOMRect = section.elem.nativeElement.getBoundingClientRect();
      if (sectionRect.y < 120) {
        // when y == 0 it means the element is exactly at the very top of the viewport
        // when y == 120 it means the element is 20 px below the very top of the viewport
        this.navService.setActiveFragment(section.fragment);
        break;
      }
    }
  }

  public onMatrixAnimationEnd() {
    this.portfolio.showProjects();
  }

  public scrollDown() {
    // scroll 1 viewport down starting from scroll Y = 0
    window.scrollTo(window.scrollX, document.documentElement.clientHeight - 56);
  }
}
