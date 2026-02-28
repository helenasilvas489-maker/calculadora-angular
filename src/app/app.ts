import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Este cara permite o uso do [(ngModel)]

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html', // Tirei o ".component" daqui
  styleUrl: './app.css', // Tirei o ".component" daqui também
})
export class AppComponent {
  // Variáveis com tipos definidos (Isso é muito importante na trilha Java/Angular)
  numero1: number = 0;
  numero2: number = 0;
  resultado: number = 0;

  // Função para realizar a soma
  somar() {
    this.resultado = this.numero1 + this.numero2;
  }
}
