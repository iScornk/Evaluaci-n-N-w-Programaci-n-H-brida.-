import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

import { Quote } from '../../models/quote.model';
import { QuotesService } from '../../services/quotes.service';
import { SettingsService } from '../../services/settings.service';
import { QuoteCardComponent } from '../../components/quote-card/quote-card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, IonicModule, QuoteCardComponent],
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage {
  quote: Quote | null = null;
  allowDeleteOnHome = false;

  constructor(
    private quotesService: QuotesService,
    private settingsService: SettingsService
  ) {}

  ionViewWillEnter() {
    this.allowDeleteOnHome = this.settingsService.getSettingsSnapshot().allowDeleteOnHome;
    this.quote = this.quotesService.getRandomQuote();
  }

  refreshRandom() {
    this.quote = this.quotesService.getRandomQuote();
  }

  async deleteFromHome(id: number) {
    await this.quotesService.deleteQuote(id);
    this.refreshRandom();
  }
}
