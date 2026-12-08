import { Locator, Page } from '@playwright/test';
import { BasePage } from '@pages/BasePage';

export class InventoryPage extends BasePage {
  readonly pageTitle: Locator;
  readonly cartLink: Locator;
  readonly inventoryItems: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = this.page.getByTestId('title');
    this.cartLink = this.page.getByTestId('shopping-cart-link');
    this.inventoryItems = this.page.getByTestId('inventory-item');
  }
}