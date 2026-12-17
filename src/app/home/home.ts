import { ChangeDetectionStrategy, Component, viewChild } from '@angular/core';
import { IgxButtonDirective, IgxToggleDirective, ToggleViewCancelableEventArgs } from '@infragistics/igniteui-angular/directives';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxToggleDirective, IgxButtonDirective],
})
export class Home {
  private readonly toggle = viewChild.required(IgxToggleDirective);

  protected toggleContent(): void {
    const toggle = this.toggle();
    if (toggle.collapsed) {
      toggle.open();
    } else {
      toggle.close();
    }
  }

  protected onOpening(args: ToggleViewCancelableEventArgs): void {
    // IgxToggle の表示をキャンセルする
    // args.cancel = true;
  }

  protected onClosing(args: ToggleViewCancelableEventArgs): void {
    // IgxToggle の非表示をキャンセルする
    // args.cancel = true;
  }
}
