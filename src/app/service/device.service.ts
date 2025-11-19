import { Injectable } from '@angular/core';
import { Device } from '@capacitor/device';

@Injectable({
  providedIn: 'root'
})
export class DeviceService {

  async getInfo() {
    return await Device.getInfo();
  }

  async getId() {
    return await Device.getId();
  }
}
