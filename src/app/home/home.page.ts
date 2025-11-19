import { Component } from '@angular/core';
import { NgIf,JsonPipe} from '@angular/common';

// Servicios
import { CameraService } from '../service/camera.service';
import { GeolocationService } from '../service/geolocation.service';
import { DeviceService } from '../service/device.service';
import { ClipboardService } from '../service/clipboard.service';

// Ionic standalone imports
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonImg,
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonImg,
    NgIf,
    JsonPipe
  ],
})
export class HomePage {
  photo?: string;             // Foto tomada
  deviceInfo: any;            // Info del dispositivo
  textoPegado: string = '';   // Texto obtenido del portapapeles

  constructor(
    private cameraService: CameraService,
    private geolocationService: GeolocationService,
    private deviceService: DeviceService,
    private clipboardService: ClipboardService
  ) {}

  // =======================
  // 📷 TOMAR FOTO
  // =======================
  async tomarFoto() {
    const img = await this.cameraService.tomarFoto();
    if (img) {
      this.photo = img;
    }
  }

  // =======================
  // 📱 DEVICE INFO
  // =======================
  async verInfoDispositivo() {
    this.deviceInfo = await this.deviceService.getInfo();
    console.log('Device Info:', this.deviceInfo);
  }

  // =======================
  // 📋 COPIAR TEXTO
  // =======================
  async copiarTexto() {
    await this.clipboardService.copiar('Hola desde Ionic 😎');
  }

  // =======================
  // 📋 PEGAR TEXTO
  // =======================
  async pegarTexto() {
    this.textoPegado = await this.clipboardService.pegar() || '';
  }
}
