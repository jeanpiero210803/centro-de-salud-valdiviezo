import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { MedicoDashboardComponent } from './medico-dashboard.component';
import { By } from '@angular/platform-browser';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

describe('MedicoDashboardComponent', () => {
  let component: MedicoDashboardComponent;
  let fixture: ComponentFixture<MedicoDashboardComponent>;
  let routerSpy: jasmine.SpyObj<Router>;
  let modalServiceSpy: jasmine.SpyObj<NgbModal>;

  beforeEach(async () => {
    const rSpy = jasmine.createSpyObj('Router', ['navigate']);
    const mSpy = jasmine.createSpyObj('NgbModal', ['open']);

    await TestBed.configureTestingModule({
      imports: [MedicoDashboardComponent],
      providers: [
        { provide: Router, useValue: rSpy },
        { provide: NgbModal, useValue: mSpy }
      ]
    })
    .compileComponents();

    routerSpy = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    modalServiceSpy = TestBed.inject(NgbModal) as jasmine.SpyObj<NgbModal>;
    fixture = TestBed.createComponent(MedicoDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should switch to pacientes view and show table', () => {
    component.setView('pacientes');
    fixture.detectChanges();

    const table = fixture.debugElement.query(By.css('table'));
    expect(table).toBeTruthy();

    const rows = fixture.debugElement.queryAll(By.css('tbody tr'));
    expect(rows.length).toBeGreaterThan(0);
  });

  it('should show Resumen button in pacientes view', () => {
    component.setView('pacientes');
    fixture.detectChanges();

    const resumenBtn = fixture.debugElement.query(By.css('button.btn-primary'));
    expect(resumenBtn).toBeTruthy();
    expect(resumenBtn.nativeElement.textContent).toContain('Resumen');
  });

  it('should open modal when Resumen is clicked', () => {
    component.setView('pacientes');
    fixture.detectChanges();

    const paciente = component.pacientes[0];
    component.verResumen(null as any, paciente);

    expect(component.selectedPatient).toBe(paciente);
    expect(modalServiceSpy.open).toHaveBeenCalled();
  });
});
