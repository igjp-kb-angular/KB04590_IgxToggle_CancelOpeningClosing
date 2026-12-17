import { Component, ViewChild } from '@angular/core';
import { IgxToggleDirective, ToggleViewCancelableEventArgs } from 'igniteui-angular';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  // title = 'igx-toggle-cancellable-event';
  @ViewChild(IgxToggleDirective, { static: true })
  public toggle: IgxToggleDirective;

  public toggleContent() {
    if (this.toggle.collapsed) {
      this.toggle.open();
    } else {
      this.toggle.close();
    }
  }

  onOpening(args: ToggleViewCancelableEventArgs): void {
    // IgxToggle 表示をキャンセルする
    // args.cancel = true;
  }

  onClosing(args: ToggleViewCancelableEventArgs): void {
    // IgxToggle 非表示をキャンセルする
    // args.cancel = true;
  }
}
