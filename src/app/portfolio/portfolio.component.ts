import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef, OnDestroy,
  OnInit,
  QueryList,
  ViewChildren
} from '@angular/core';
import {Project} from "./project/Project";
import {environment} from "../../environments/environment";
import {Subscription} from "rxjs";
import {ProjectComponent} from "./project/project.component";
import { trigger, style, animate, transition } from '@angular/animations';

@Component({
  selector: 'app-portfolio',
  templateUrl: './portfolio.component.html',
  styleUrls: ['./portfolio.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('400ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class PortfolioComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChildren("projectComponent", {read: ElementRef})
  public projectComponents!: QueryList<ElementRef>;

  public shouldScrollToLastProject: boolean = false;
  public subscriptions: Subscription[] = [];
  public renderedProjects: Project[] = [];
  public projects: Project[] = [];
  public isLoading: boolean = true;

  private shouldShowProjects: boolean = false;

  constructor(private changeDetectorRef: ChangeDetectorRef) {
  }

  ngOnDestroy() {
    this.subscriptions.forEach(s => s.unsubscribe());
  }

  ngAfterViewInit(): void {
    const s = this.projectComponents.changes.subscribe((updatedProjectComponents: QueryList<ElementRef>) => {
      if (this.shouldScrollToLastProject) {
        this.shouldScrollToLastProject = false;
        updatedProjectComponents.last.nativeElement.scrollIntoView({block: "center"});
      }
    });

    this.subscriptions.push(s);
  }

  async ngOnInit() {
    try {
      if (!environment.loadProjects)
        return;

            this.projects = [
        {
          name: 'bsort',
          imgUrls: ['/assets/img/bsort/branch_misses.webp', '/assets/img/bsort/cache.webp', '/assets/img/bsort/conclusion.webp', '/assets/img/bsort/cycles.webp', '/assets/img/bsort/floating-point-tracing.webp'],
          techStack: [{ name: 'C++', icon: '/assets/img/tech/c++.webp', iconType: 'img' as any }],
          links: [{ name: 'portfolio.link.paper', url: 'https://doi.org/10.48550/arXiv.2603.08929', icon: '/assets/img/tech/doi.svg', iconType: 'img' as any }, { name: 'GitHub', url: 'https://github.com/BenjaminGuzman/bsort', icon: '/assets/img/tech/github-light.webp', iconType: 'img' as any, iconClass: 'invert dark:invert-0' }],
          description: 'portfolio.projects.bsort.desc',
          tags: ['portfolio.tag.algorithms', 'portfolio.tag.research', 'portfolio.tag.highPerformance', 'portfolio.tag.profiling'],
          skills: 'C++, algorithms, academic research & writing, profiling',
          years: '2020 - 2026'
        },
        {
          name: 'lox',
          imgUrls: ['/assets/img/lox/lox.png'],
          techStack: [
            { name: 'C++', icon: '/assets/img/tech/c++.webp', iconType: 'img' as any },
            { name: 'LLVM', icon: '/assets/img/tech/llvm.webp', iconType: 'img' as any }
          ],
          links: [{ name: 'GitHub', url: 'https://github.com/BenjaminGuzman/lox', icon: '/assets/img/tech/github-light.webp', iconType: 'img' as any, iconClass: 'invert dark:invert-0' }],
          description: 'portfolio.projects.lox.desc',
          tags: ['portfolio.tag.compilers', 'portfolio.tag.interpreters', 'portfolio.tag.languageTheory'],
          skills: 'C++, language theory, compilers, interpreters',
          years: '2026'
        },
        {
          name: 'docker compose viz',
          imgUrls: ['/assets/img/docker compose viz/0.webp', '/assets/img/docker compose viz/1.webp'],
          techStack: [
            { name: 'Go', icon: 'devicon-go-plain colored', iconType: 'class' as any },
            { name: 'Docker', icon: 'devicon-docker-plain colored', iconType: 'class' as any },
            { name: 'Graphviz', icon: '/assets/img/tech/graphviz.webp', iconType: 'img' as any }
          ],
          links: [{ name: 'GitHub', url: 'https://github.com/docker/compose/pull/10376', icon: '/assets/img/tech/github-light.webp', iconType: 'img' as any, iconClass: 'invert dark:invert-0' }],
          description: 'portfolio.projects.dockerViz.desc',
          tags: ['portfolio.tag.docker', 'portfolio.tag.tooling', 'portfolio.tag.openSource'],
          skills: 'Go, Docker, Open source contribution',
          years: '2023'
        },
        {
          name: 'Login monitor',
          imgUrls: ['/assets/img/Login monitor/0.webp', '/assets/img/Login monitor/1.webp'],
          techStack: [
            { name: 'Go', icon: 'devicon-go-plain colored', iconType: 'class' as any },
            { name: 'GCP', icon: 'devicon-googlecloud-plain colored', iconType: 'class' as any },
            { name: 'AWS', icon: 'devicon-amazonwebservices-original colored', iconType: 'class' as any },
            { name: 'Linux', icon: 'devicon-linux-plain', iconType: 'class' as any },
          ],
          links: [
            { name: 'GitHub', url: 'https://github.com/BenjaminGuzman/login-monitor', icon: '/assets/img/tech/github-light.webp', iconType: 'img' as any, iconClass: 'invert dark:invert-0' },
            { name: 'Medium', url: 'https://blog.devgenius.io/monitoring-logins-to-a-server-4cbd1515a4b9', icon: '/assets/img/tech/medium.webp', iconType: 'img' as any }
          ],
          description: 'portfolio.projects.loginMonitor.desc',
          tags: ['portfolio.tag.security', 'portfolio.tag.linux', 'portfolio.tag.monitoring', 'portfolio.tag.tooling'],
          skills: 'Go',
          years: '2022'
        },
        {
          name: 'gentoo-utils',
          imgUrls: ['/assets/img/gentoo-utils/gentoo.png'],
          techStack: [
            { name: 'Bash', icon: 'devicon-bash-plain', iconType: 'class' as any },
            { name: 'Go', icon: 'devicon-go-plain colored', iconType: 'class' as any },
            { name: 'Gentoo', icon: '/assets/img/tech/gentoo.svg', iconType: 'img' as any }
          ],
          links: [{ name: 'GitHub', url: 'https://github.com/BenjaminGuzman/gentoo-utils', icon: '/assets/img/tech/github-light.webp', iconType: 'img' as any, iconClass: 'invert dark:invert-0' }],
          description: 'portfolio.projects.gentooUtils.desc',
          tags: ['portfolio.tag.linux', 'portfolio.tag.automation', 'portfolio.tag.sysadmin'],
          skills: 'Bash, OS',
          years: 'portfolio.projects.gentooUtils.years'
        },
        {
          name: 'SpineWare',
          imgUrls: ['/assets/img/SpineWare/0.webp', '/assets/img/SpineWare/1.webp', '/assets/img/SpineWare/2.webp', '/assets/img/SpineWare/3.webp'],
          techStack: [
            { name: 'Java', icon: 'devicon-java-plain colored', iconType: 'class' as any },
            { name: 'Linux', icon: 'devicon-linux-plain', iconType: 'class' as any },
            { name: 'OpenCV', icon: '/assets/img/tech/opencv.svg', iconType: 'img' as any }
          ],
          links: [{ name: 'GitHub', url: 'https://github.com/BenjaminGuzman/SpineWare', icon: '/assets/img/tech/github-light.webp', iconType: 'img' as any, iconClass: 'invert dark:invert-0' }],
          description: 'portfolio.projects.spineware.desc',
          tags: ['portfolio.tag.computerVision', 'portfolio.tag.desktopApp'],
          skills: 'Java',
          years: '2020'
        },
        {
          name: 'Microstart',
          imgUrls: ['/assets/img/Microstart/0.webp', '/assets/img/Microstart/1.webp', '/assets/img/Microstart/2.webp'],
          techStack: [
            { name: 'Java', icon: 'devicon-java-plain colored', iconType: 'class' as any },
            { name: 'Python', icon: 'devicon-python-plain colored', iconType: 'class' as any },
            { name: 'Bash', icon: 'devicon-bash-plain', iconType: 'class' as any }
          ],
          links: [{ name: 'GitHub', url: 'https://github.com/BenjaminGuzman/microstart', icon: '/assets/img/tech/github-light.webp', iconType: 'img' as any, iconClass: 'invert dark:invert-0' }],
          description: 'portfolio.projects.microstart.desc',
          tags: ['portfolio.tag.cli', 'portfolio.tag.microservices', 'portfolio.tag.tooling', 'portfolio.tag.concurrency'],
          skills: 'Java',
          years: '2023 - 2024'
        },
        {
          name: 'GQLFedUtils',
          imgUrls: ['/assets/img/GQLFedUtils/0.webp', '/assets/img/GQLFedUtils/1.webp', '/assets/img/GQLFedUtils/2.webp'],
          techStack: [{ name: 'Java', icon: 'devicon-java-plain colored', iconType: 'class' as any }],
          links: [{ name: 'GitHub', url: 'https://github.com/BenjaminGuzman/GQLFedUtils', icon: '/assets/img/tech/github-light.webp', iconType: 'img' as any, iconClass: 'invert dark:invert-0' }],
          description: 'portfolio.projects.gqlFedUtils.desc',
          tags: ['portfolio.tag.graphql', 'portfolio.tag.backendTooling'],
          skills: 'Java',
          years: '2023 - 2024'
        },
        {
          name: 'supermock',
          imgUrls: ['/assets/img/supermock/0.webp', '/assets/img/supermock/1.webp', '/assets/img/supermock/2.webp', '/assets/img/supermock/3.webp', '/assets/img/supermock/4.webp'],
          techStack: [
            { name: 'Go', icon: 'devicon-go-plain colored', iconType: 'class' as any },
            { name: 'TypeScript', icon: 'devicon-typescript-plain colored', iconType: 'class' as any },
            { name: 'Angular', icon: 'devicon-angularjs-plain colored', iconType: 'class' as any },
            { name: 'Docker', icon: 'devicon-docker-plain colored', iconType: 'class' as any },
            { name: 'Python', icon: 'devicon-python-plain colored', iconType: 'class' as any },
            { name: 'Tailwindcss', icon: 'devicon-tailwindcss-plain colored', iconType: 'class' as any },
            { name: 'Nginx', icon: 'devicon-nginx-original colored', iconType: 'class' as any }
          ],
          links: [{ name: 'GitHub', url: 'https://github.com/BenjaminGuzman/supermock', icon: '/assets/img/tech/github-light.webp', iconType: 'img' as any, iconClass: 'invert dark:invert-0' }],
          description: 'portfolio.projects.supermock.desc',
          tags: ['portfolio.tag.web', 'portfolio.tag.testing', 'portfolio.tag.microservices', 'portfolio.tag.spa', 'portfolio.tag.automation'],
          skills: '',
          years: '2022'
        }
      ];
      this.projects = this.projects.reverse(); // reverse the array because pop operation is less expensive as compared
      // to slice operation (which moves the elements on each call) (see loadMore method)

      this.loadMore(false); // push the first 3 projects
    } catch (e) {
      // network error should be handled by getProjects()
    } finally {
      this.isLoading = false;

      // this is to prevent the UI from blocking because it is rendering the matrix animation and the project list
      if (this.shouldShowProjects)
        this.changeDetectorRef.markForCheck();
    }
  }

  showProjects() {
    this.shouldShowProjects = true;
    if (!this.isLoading) {
      // this.changeDetectorRef.detectChanges();
      this.changeDetectorRef.markForCheck();
    }
  }

  loadMore(scroll: boolean = true) {
    let p: Project | undefined;

    for (let i = 0; i < 3 && (p = this.projects.pop()) !== undefined; i++)
      this.renderedProjects.push(p);

    this.changeDetectorRef.markForCheck();

    if (scroll) {
      this.shouldScrollToLastProject = true;

      // old code (now scrollIntoView is used whenever the ViewChildren changes)
      // window.scrollTo(window.scrollX, window.scrollY + document.documentElement.clientHeight / 2); // scroll down half the viewport
    }

    // "show more" button will be automatically hidden when projects array is empty (see template)
  }
}
