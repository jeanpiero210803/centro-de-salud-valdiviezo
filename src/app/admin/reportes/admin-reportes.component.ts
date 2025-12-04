import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IngresoMensual } from '../../models/model-ingresos-mensuales';

@Component({
  selector: 'app-admin-reportes',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './admin-reportes.component.html',
  styleUrls: ['./admin-reportes.component.css']
})
export class AdminReportesComponent implements OnInit {
  estadisticas: any = {
    totalCitas: 0,
    citasAtendidas: 0,
    citasCanceladas: 0,
    totalIngresos: 0
  };
  resumenCitas: any[] = [];
  private apiUrl = 'http://localhost:8080/api/reportes';

  constructor(private http: HttpClient) { }

  ngOnInit() {
    this.actualizarDatos();
  }

  actualizarDatos() {
    this.cargarEstadisticas();
    this.cargarResumen();
  }

  cargarEstadisticas() {
    this.http.get<any>(`${this.apiUrl}/dashboard`).subscribe(data => {
      this.estadisticas = data;
    });
  }

  cargarResumen() {
    this.http.get<any[]>(`${this.apiUrl}/resumen`).subscribe(data => {
      this.resumenCitas = data;
    });
  }

  
}
