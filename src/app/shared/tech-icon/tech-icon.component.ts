import {ChangeDetectionStrategy, Component, Input} from '@angular/core';

export type TechIconType = 'img' | 'class' | 'material-icon';
export type TechIconSize = 'xs' | 'sm' | 'md' | 'lg';

@Component({
  selector: 'app-tech-icon',
  templateUrl: './tech-icon.component.html',
  styleUrls: ['./tech-icon.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TechIconComponent {
  @Input()
  public icon: string | undefined;

  @Input()
  public iconType: TechIconType | undefined = 'class';

  @Input()
  public label: string = '';

  @Input()
  public iconClass: string = '';

  @Input()
  public size: TechIconSize = 'sm';

  @Input()
  public showFallbackText: boolean = false;

  public get pixelSize(): number {
    switch (this.size) {
      case 'lg':
        return 48;
      case 'md':
        return 32;
      case 'xs':
        return 16;
      default:
        return 24;
    }
  }

  public get imgClasses(): string {
    const sizeClasses = this.size === 'lg'
      ? 'max-w-12 w-12 h-12 object-contain'
      : this.size === 'md'
        ? 'w-8 h-8 object-contain'
        : this.size === 'xs'
          ? 'w-4 h-4 object-contain'
          : 'max-w-6 w-6 h-6 object-contain';
    return `${sizeClasses} ${this.iconClass}`.trim();
  }

  public get classIconClasses(): string {
    const sizeClasses = this.size === 'lg'
      ? 'max-w-12 w-12 text-4xl'
      : this.size === 'md'
        ? 'w-8 text-3xl'
        : this.size === 'xs'
          ? 'text-base'
          : 'text-2xl';
    return `${this.icon || ''} ${sizeClasses} ${this.iconClass}`.trim();
  }

  public get materialIconClasses(): string {
    const sizeClasses = this.size === 'lg'
      ? 'w-12 max-w-12 text-4xl'
      : this.size === 'md'
        ? 'w-8 text-3xl'
        : this.size === 'xs'
          ? 'text-base'
          : 'text-2xl';
    return `material-icons ${sizeClasses} ${this.iconClass}`.trim();
  }
}
