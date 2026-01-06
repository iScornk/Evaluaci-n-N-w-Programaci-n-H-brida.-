import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

import { Quote } from '../../models/quote.model';
import { QuotesService } from '../../services/quotes.service';
import { QuoteFormComponent } from '../../components/quote-form/quote-form.component';

@Component({
  selector: 'app-manage-quotes',
  standalone: true,
  imports: [CommonModule, IonicModule, QuoteFormComponent],
  templateUrl: './manage-quotes.page.html',
  styleUrls: ['./manage-quotes.page.scss'],
})
export class ManageQuotesPage {
  quotes: Quote[] = [];

  constructor(private quotesService: QuotesService) {}

  ionViewWillEnter() {
    this.quotesService.getQuotesObservable().subscribe(q => (this.quotes = q));
  }

  async addQuote(data: { text: string; author: string }) {
    await this.quotesService.addQuote(data.text, data.author);
  }

  async deleteQuote(id: number) {
    await this.quotesService.deleteQuote(id);
  }
}
