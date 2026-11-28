import {NgModule} from '@angular/core';
import {BrowserModule} from '@angular/platform-browser';
import {SwiperModule} from 'swiper/angular';
import SwiperCore, {Lazy, Navigation} from 'swiper';

import {AppRoutingModule} from './app-routing.module';
import {AppComponent} from './app.component';
import {NavComponent} from './nav/nav.component';
import {FooterComponent} from './footer/footer.component';
import {BrowserAnimationsModule} from "@angular/platform-browser/animations";
import {PortfolioComponent} from './portfolio/portfolio.component';
import {ProjectComponent} from './portfolio/project/project.component';
import {HttpClientModule} from '@angular/common/http';
import {SocialMediaComponent} from './social-media/social-media.component';
import {DataBackgroundDirective} from './data-background.directive';
import {SkillsComponent} from './skills/skills.component';
import {SkillComponent} from './skills/skill/skill.component';
import {ReactiveFormsModule} from "@angular/forms";
import {MatrixAnimationComponent} from './matrix-animation/matrix-animation.component';
import {NgOptimizedImage} from "@angular/common";
import {PapersComponent} from './papers/papers.component';
import {PaperComponent} from './papers/paper/paper.component';
import {TechIconComponent} from './shared/tech-icon/tech-icon.component';
import {LanguageSelectorComponent} from './shared/language-selector/language-selector.component';
import {TranslatePipe} from './i18n/translate.pipe';

SwiperCore.use([Navigation, Lazy]);

import {ExperienceComponent} from './experience/experience.component';
import {OpenSourceComponent} from './open-source/open-source.component';

@NgModule({
  declarations: [
    AppComponent,
    NavComponent,
    FooterComponent,
    PortfolioComponent,
    ProjectComponent,
    SocialMediaComponent,
    DataBackgroundDirective,
    SkillsComponent,
    SkillComponent,
    PapersComponent,
    PaperComponent,
    TechIconComponent,
    LanguageSelectorComponent,
    TranslatePipe,
    MatrixAnimationComponent,
    ExperienceComponent,
    OpenSourceComponent
  ],
    imports: [
        BrowserModule.withServerTransition({appId: 'serverApp'}),
        BrowserAnimationsModule,
        AppRoutingModule,
        SwiperModule,
        HttpClientModule,
        ReactiveFormsModule,
        NgOptimizedImage
    ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {
}
