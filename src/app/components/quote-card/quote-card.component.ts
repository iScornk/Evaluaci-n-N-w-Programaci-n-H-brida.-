import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Quote } from '../../models/quote.model';

@Component({
  selector: 'app-quote-card',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './quote-card.component.html',
  styleUrls: ['./quote-card.component.scss'],
})
export class QuoteCardComponent {
  @Input() quote: Quote | null = null;
  @Input() showDelete = false;
  @Output() delete = new EventEmitter<number>();
}
