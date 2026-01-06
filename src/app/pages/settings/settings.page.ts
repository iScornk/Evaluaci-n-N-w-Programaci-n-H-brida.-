import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { SettingsService } from '../../services/settings.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
})
export class SettingsPage {
  allowDeleteOnHome = false;

  constructor(private settingsService: SettingsService) {}

  ionViewWillEnter() {
    this.allowDeleteOnHome = this.settingsService.getSettingsSnapshot().allowDeleteOnHome;
  }

  onToggle(ev: any) {
    const value = !!ev.detail.checked;
    this.allowDeleteOnHome = value;
    this.settingsService.setAllowDeleteOnHome(value);
  }
}
