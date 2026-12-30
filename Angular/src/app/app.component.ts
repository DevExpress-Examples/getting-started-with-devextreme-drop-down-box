import { Component, viewChild } from '@angular/core';
import { DxListComponent, DxDropDownBoxModule, DxListModule } from 'devextreme-angular';
import type { DxListTypes } from 'devextreme-angular/ui/list';


@Component({
    selector: 'app-root',
    imports: [DxDropDownBoxModule, DxListModule],
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  readonly list = viewChild.required<DxListComponent>(DxListComponent);

  fruits: string[] = ['Apples', 'Oranges', 'Lemons', 'Pears', 'Pineapples'];

  dataSource: string[] = this.fruits;

  selectedFruit = '';

  isDropDownBoxOpened = false;

  changeDropDownBoxValue(args: DxListTypes.SelectionChangedEvent): void {
    this.selectedFruit = args.addedItems[0];
    this.isDropDownBoxOpened = false;
  }

  addItem(): void {
    this.dataSource.push(this.selectedFruit);
    this.selectedFruit = '';
    this.list().instance.reload();
  }

  onItemDeleting(e: DxListTypes.ItemDeletingEvent): void {
    if (this.dataSource.length === 1) {
      e.cancel = true;
    }
  }
}
