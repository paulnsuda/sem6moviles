import { Injectable } from '@angular/core';
import { Clipboard } from '@capacitor/clipboard';

@Injectable({
  providedIn: 'root'
})
export class ClipboardService {

  async copiar(texto: string) {
    await Clipboard.write({
      string: texto
    });
  }

  async pegar() {
    const result = await Clipboard.read();
    return result.value;
  }
}
