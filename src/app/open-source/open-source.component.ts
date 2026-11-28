import {ChangeDetectionStrategy, Component} from '@angular/core';
import {trigger, style, animate, transition} from '@angular/animations';

export interface OpenSourceContribution {
  project: string;
  organization: string;
  repo: string;
  repoUrl: string;
  date: string;
  points: string[];
}

@Component({
  selector: 'app-open-source',
  templateUrl: './open-source.component.html',
  styleUrls: ['./open-source.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({opacity: 0, transform: 'translateY(20px)'}),
        animate('400ms ease-out', style({opacity: 1, transform: 'translateY(0)'}))
      ])
    ])
  ]
})
export class OpenSourceComponent {
  public readonly contributions: OpenSourceContribution[] = [
    {
      project: 'EoS (Embedded Operating System)',
      organization: 'EmbeddedOS Research Foundation',
      repo: 'embeddedos-org/eos',
      repoUrl: 'https://github.com/embeddedos-org/eos',
      date: 'openSource.eos.date',
      points: [
        'openSource.eos.point1',
        'openSource.eos.point2',
        'openSource.eos.point3'
      ]
    },
    {
      project: 'ebuild',
      organization: 'EmbeddedOS Research Foundation',
      repo: 'embeddedos-org/ebuild',
      repoUrl: 'https://github.com/embeddedos-org/ebuild',
      date: 'openSource.ebuild.date',
      points: [
        'openSource.ebuild.point1',
        'openSource.ebuild.point2'
      ]
    },
    {
      project: 'Docker Compose',
      organization: 'Docker',
      repo: 'docker/compose',
      repoUrl: 'https://github.com/docker/compose',
      date: 'openSource.docker.date',
      points: [
        'openSource.docker.point1'
      ]
    }
  ];
}
