import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { MedicoDashboardComponent } from './medico-dashboard.component';
import { By } from '@angular/platform-browser';

describe('MedicoDashboardComponent', () => {
  let component: MedicoDashboardComponent;
  let fixture: ComponentFixture<MedicoDashboardComponent>;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    const rSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [MedicoDashboardComponent],
      providers: [
        { provide: Router, useValue: rSpy }
      ]
    })
    .compileComponents();

    routerSpy = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    fixture = TestBed.createComponent(MedicoDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the sidebar buttons', () => {
    const buttons = fixture.debugElement.queryAll(By.css('.menu-btn'));
    const buttonTexts = buttons.map(btn => btn.nativeElement.textContent.trim());

    expect(buttonTexts).toContain('Inicio');
    expect(buttonTexts).toContain('Pacientes');
    expect(buttonTexts).toContain('Citas Pendientes');
    expect(buttonTexts).toContain('Citas Aprobadas');
    expect(buttonTexts).toContain('Citas Canceladas');
  });

  it('should render the logout button', () => {
    const logoutBtn = fixture.debugElement.query(By.css('.btn-logout'));
    expect(logoutBtn).toBeTruthy();
    expect(logoutBtn.nativeElement.textContent).toContain('Cerrar Sesión');
  });

  it('should navigate to login-selection on logout', () => {
    component.logout();
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/login-selection']);
  });
});
