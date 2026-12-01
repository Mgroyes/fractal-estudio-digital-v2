
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  menuOpen = false;

  // Datos de contacto: reemplazar por tu número comercial real.
  whatsappNumber = '573000000000';

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }

  contactWhatsApp(): void {
    const message = encodeURIComponent(
      'Hola Fractal, estoy interesado en sus servicios digitales. Me gustaría recibir información.'
    );

    window.open(
      `https://wa.me/${this.whatsappNumber}?text=${message}`,
      '_blank'
    );
  }

  sendMessage(event: Event): void {
    event.preventDefault();

    const form = event.target as HTMLFormElement;
    const data = new FormData(form);

    const name = data.get('name');
    const email = data.get('email');
    const service = data.get('service');
    const message = data.get('message');

    const text = encodeURIComponent(
      `Hola Fractal Estudio Digital.

Nombre: ${name}
Correo: ${email}
Servicio: ${service}

Mensaje:
${message}`
    );

    window.open(
      `https://wa.me/${this.whatsappNumber}?text=${text}`,
      '_blank'
    );

    form.reset();
  }

}
