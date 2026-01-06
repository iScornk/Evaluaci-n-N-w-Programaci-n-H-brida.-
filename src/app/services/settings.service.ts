import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Settings } from '../models/settings.model';

@Injectable({ providedIn: 'root' })
export class SettingsService {
  private settings$ = new BehaviorSubject<Settings>({
    allowDeleteOnHome: true,
  });

  getSettingsObservable() {
    return this.settings$.asObservable();
  }

  getSettingsSnapshot() {
    return this.settings$.value;
  }

  setAllowDeleteOnHome(value: boolean) {
    this.settings$.next({ ...this.settings$.value, allowDeleteOnHome: value });
  }
}
