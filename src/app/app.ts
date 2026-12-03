
import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import {
  faArrowUpRightFromSquare,
  faArrowRight,
  faArrowUp,
  faPalette,
  faCode,
  faLaptopCode,
  faLightbulb,
  faCircleCheck,
  faPaintbrush,
  faLayerGroup,
  faMobileScreen,
  faBars,
  faXmark,
  faArrowDown,
  faStar,
  faRocket,
  faEnvelope,
  faGlobe,
  faPenRuler,
  faMagnifyingGlass,
  faWandMagicSparkles,
  faPaperPlane
} from '@fortawesome/free-solid-svg-icons';

import {
  faInstagram,
  faBehance,
  faLinkedin,
  faGithub,
  faWhatsapp
} from '@fortawesome/free-brands-svg-icons';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FontAwesomeModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  // ICONOS GENERALES
  faArrowUpRightFromSquare = faArrowUpRightFromSquare;
  faArrowRight = faArrowRight;
  faArrowUp = faArrowUp;
  faPalette = faPalette;
  faCode = faCode;
  faLaptopCode = faLaptopCode;
  faLightbulb = faLightbulb;
  faCircleCheck = faCircleCheck;
  faPaintbrush = faPaintbrush;
  faLayerGroup = faLayerGroup;
  faMobileScreen = faMobileScreen;
  faBars = faBars;
  faXmark = faXmark;
  faArrowDown = faArrowDown;
  faStar = faStar;
  faRocket = faRocket;
  faEnvelope = faEnvelope;
  faGlobe = faGlobe;
  faPenRuler = faPenRuler;
  faMagnifyingGlass = faMagnifyingGlass;
  faWandMagicSparkles = faWandMagicSparkles;
  faPaperPlane = faPaperPlane;

  // REDES SOCIALES
  faInstagram = faInstagram;
  faBehance = faBehance;
  faLinkedin = faLinkedin;
  faGithub = faGithub;
  faWhatsapp = faWhatsapp;

  menuOpen = false;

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
