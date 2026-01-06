import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Quote } from '../models/quote.model';

import { Capacitor } from '@capacitor/core';
import {
  CapacitorSQLite,
  SQLiteConnection,
  SQLiteDBConnection,
} from '@capacitor-community/sqlite';

@Injectable({ providedIn: 'root' })
export class QuotesService {
  private sqlite = new SQLiteConnection(CapacitorSQLite);
  private db: SQLiteDBConnection | null = null;

  private quotes$ = new BehaviorSubject<Quote[]>([]);
  private initialized = false;

  async init(): Promise<void> {
    if (this.initialized) return;

    const platform = Capacitor.getPlatform();
    if (platform === 'web') {
      await this.sqlite.initWebStore();
    }

    this.db = await this.sqlite.createConnection('quotesdb', false, 'no-encryption', 1, false);
    await this.db.open();

    await this.db.execute(`
      CREATE TABLE IF NOT EXISTS quotes(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        text TEXT NOT NULL,
        author TEXT NOT NULL
      );
    `);

    await this.reload();

    if (this.quotes$.value.length === 0) {
      await this.seedIfEmpty();
      await this.reload();
    }

    this.initialized = true;
  }

  getQuotesObservable() {
    return this.quotes$.asObservable();
  }

  getQuotesSnapshot() {
    return this.quotes$.value;
  }

  getRandomQuote(): Quote | null {
    const list = this.quotes$.value;
    if (list.length === 0) return null;
    const i = Math.floor(Math.random() * list.length);
    return list[i];
  }

  async addQuote(text: string, author: string): Promise<void> {
    this.ensureDb();
    await this.db!.run('INSERT INTO quotes (text, author) VALUES (?, ?);', [text.trim(), author.trim()]);
    await this.reload();
  }

  async deleteQuote(id: number): Promise<void> {
    this.ensureDb();
    await this.db!.run('DELETE FROM quotes WHERE id = ?;', [id]);
    await this.reload();
  }

  private async reload(): Promise<void> {
    this.ensureDb();
    const res = await this.db!.query('SELECT id, text, author FROM quotes ORDER BY id DESC;');
    this.quotes$.next((res.values ?? []) as Quote[]);
  }

  private ensureDb() {
    if (!this.db) {
      throw new Error('DB no inicializada. Llama a quotesService.init() al arrancar la app.');
    }
  }

  private async seedIfEmpty(): Promise<void> {
    this.ensureDb();
    await this.db!.run('INSERT INTO quotes (text, author) VALUES (?, ?);', [
      'El éxito consiste en obtener lo que se desea. La felicidad en disfrutar lo que se obtiene.',
      'Ralph Waldo Emerson',
    ]);
    await this.db!.run('INSERT INTO quotes (text, author) VALUES (?, ?);', [
      'Las personas no son recordadas por el número de veces que fracasan, sino por el número de veces que tienen éxito.',
      'Thomas Edison',
    ]);
    await this.db!.run('INSERT INTO quotes (text, author) VALUES (?, ?);', [
      'Ningún viento es bueno para el barco que no sabe adónde va.',
      'Séneca',
    ]);
  }
}
