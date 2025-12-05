import { Component, inject, TemplateRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { NgbModal, NgbModule } from '@ng-bootstrap/ng-bootstrap';

interface PacienteMock {
  id: number;
  nombres: string;
  apellidos: string;
  dni: string;
  fechaNacimiento: string;
  sexo: string;
  estado: number;
  ubigeo: number;
  direccion: string;
  telefono: string;
  email: string;
}

@Component({
  selector: 'app-medico-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, NgbModule],
  templateUrl: './medico-dashboard.component.html',
  styleUrls: ['./medico-dashboard.component.css']
})
export class MedicoDashboardComponent {

  currentView: string = 'inicio';
  private modalService = inject(NgbModal);
  selectedPatient: PacienteMock | null = null;

  // Mock data matching the image columns + extra for Resumen
  pacientes: PacienteMock[] = [
    { id: 1, nombres: 'Juan', apellidos: 'Perez Gomez', dni: '12345678', fechaNacimiento: '1990-05-10', sexo: 'M', estado: 1, ubigeo: 1, direccion: 'Av. Siempre Viva 123', telefono: '999888777', email: 'juan.perez@email.com' },
    { id: 2, nombres: 'Maria', apellidos: 'Lopez Quispe', dni: '23456789', fechaNacimiento: '1985-02-14', sexo: 'F', estado: 3, ubigeo: 2, direccion: 'Jr. Los Claveles 456', telefono: '987654321', email: 'maria.lopez@email.com' },
    { id: 3, nombres: 'Carlos', apellidos: 'Ruiz Diaz', dni: '34567890', fechaNacimiento: '1988-08-20', sexo: 'M', estado: 1, ubigeo: 3, direccion: 'Calle Las Flores 789', telefono: '912345678', email: 'carlos.ruiz@email.com' },
    { id: 4, nombres: 'Ana', apellidos: 'Torres Paz', dni: '45678901', fechaNacimiento: '1995-11-30', sexo: 'F', estado: 2, ubigeo: 4, direccion: 'Av. El Sol 101', telefono: '998877665', email: 'ana.torres@email.com' },
    { id: 5, nombres: 'Luis', apellidos: 'Gomez Soto', dni: '56789012', fechaNacimiento: '1982-03-25', sexo: 'M', estado: 1, ubigeo: 5, direccion: 'Jr. Luna 202', telefono: '911223344', email: 'luis.gomez@email.com' }
  ];

  constructor(private router: Router) {}

  setView(view: string) {
    this.currentView = view;
  }

  logout() {
    this.router.navigate(['/login-selection']);
  }

  verResumen(content: TemplateRef<any>, paciente: PacienteMock) {
    this.selectedPatient = paciente;
    this.modalService.open(content, { size: 'lg' });
  }
}
