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

interface CitaMock {
  id: number;
  paciente: string;
  fecha: string;
  hora: string;
  motivo: string;
  estado: 'Pendiente' | 'Aprobada' | 'Cancelada';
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

  // Mock data for Patients
  pacientes: PacienteMock[] = [
    { id: 1, nombres: 'Juan', apellidos: 'Perez Gomez', dni: '12345678', fechaNacimiento: '1990-05-10', sexo: 'M', estado: 1, ubigeo: 1, direccion: 'Av. Siempre Viva 123', telefono: '999888777', email: 'juan.perez@email.com' },
    { id: 2, nombres: 'Maria', apellidos: 'Lopez Quispe', dni: '23456789', fechaNacimiento: '1985-02-14', sexo: 'F', estado: 3, ubigeo: 2, direccion: 'Jr. Los Claveles 456', telefono: '987654321', email: 'maria.lopez@email.com' },
    { id: 3, nombres: 'Carlos', apellidos: 'Ruiz Diaz', dni: '34567890', fechaNacimiento: '1988-08-20', sexo: 'M', estado: 1, ubigeo: 3, direccion: 'Calle Las Flores 789', telefono: '912345678', email: 'carlos.ruiz@email.com' },
    { id: 4, nombres: 'Ana', apellidos: 'Torres Paz', dni: '45678901', fechaNacimiento: '1995-11-30', sexo: 'F', estado: 2, ubigeo: 4, direccion: 'Av. El Sol 101', telefono: '998877665', email: 'ana.torres@email.com' },
    { id: 5, nombres: 'Luis', apellidos: 'Gomez Soto', dni: '56789012', fechaNacimiento: '1982-03-25', sexo: 'M', estado: 1, ubigeo: 5, direccion: 'Jr. Luna 202', telefono: '911223344', email: 'luis.gomez@email.com' }
  ];

  // Mock data for Citas
  citas: CitaMock[] = [
    { id: 101, paciente: 'Juan Perez Gomez', fecha: '2023-12-05', hora: '09:00', motivo: 'Dolor de cabeza', estado: 'Pendiente' },
    { id: 102, paciente: 'Maria Lopez Quispe', fecha: '2023-12-05', hora: '10:00', motivo: 'Chequeo general', estado: 'Pendiente' },
    { id: 103, paciente: 'Carlos Ruiz Diaz', fecha: '2023-12-06', hora: '11:00', motivo: 'Gripe', estado: 'Aprobada' },
    { id: 104, paciente: 'Ana Torres Paz', fecha: '2023-12-04', hora: '15:00', motivo: 'Consulta pediatría', estado: 'Cancelada' },
    { id: 105, paciente: 'Luis Gomez Soto', fecha: '2023-12-07', hora: '12:30', motivo: 'Dolor estomacal', estado: 'Pendiente' }
  ];

  constructor(private router: Router) {}

  get citasPendientes() { return this.citas.filter(c => c.estado === 'Pendiente'); }
  get citasAprobadas() { return this.citas.filter(c => c.estado === 'Aprobada'); }
  get citasCanceladas() { return this.citas.filter(c => c.estado === 'Cancelada'); }

  setView(view: string) {
    this.currentView = view;
  }

  logout() {
    localStorage.removeItem('userId');
    localStorage.removeItem('userName');
    localStorage.removeItem('userType');
    this.router.navigate(['/login-selection']);
  }

  verResumen(content: TemplateRef<any>, paciente: PacienteMock) {
    this.selectedPatient = paciente;
    this.modalService.open(content, { size: 'lg' });
  }

  aceptarCita(id: number) {
    this.actualizarEstadoCita(id, 'Aprobada');
  }

  cancelarCita(id: number) {
    if(confirm('¿Está seguro de cancelar esta cita?')) {
        this.actualizarEstadoCita(id, 'Cancelada');
    }
  }

  private actualizarEstadoCita(id: number, estado: 'Aprobada' | 'Cancelada') {
    const cita = this.citas.find(c => c.id === id);
    if (cita) {
      cita.estado = estado;
    }
  }
}
