// src/app/service/camera.service.ts
import { Injectable } from '@angular/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

@Injectable({
  providedIn: 'root',
})
export class CameraService {

  // Devuelve la foto en base64 (dataUrl) para mostrarla en la vista
  async tomarFoto(): Promise<string | undefined> {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        source: CameraSource.Camera,          // abre la cámara directamente
        resultType: CameraResultType.DataUrl, // usaremos image.dataUrl
      });

      return image.dataUrl; // string que luego usaremos en [src]
    } catch (err) {
      console.error('Error al tomar foto:', err);
      return undefined;
    }
  }
}

