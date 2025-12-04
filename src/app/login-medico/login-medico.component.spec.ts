import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { LoginMedicoComponent } from './login-medico.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth';
import { of } from 'rxjs';

describe('LoginMedicoComponent', () => {
  let component: LoginMedicoComponent;
  let fixture: ComponentFixture<LoginMedicoComponent>;
  let routerSpy: jasmine.SpyObj<Router>;
  let authSpy: jasmine.SpyObj<AuthService>;

  beforeEach(async () => {
    const rSpy = jasmine.createSpyObj('Router', ['navigate']);
    const aSpy = jasmine.createSpyObj('AuthService', ['login']);

    await TestBed.configureTestingModule({
      imports: [LoginMedicoComponent, FormsModule, CommonModule],
      providers: [
        { provide: Router, useValue: rSpy },
        { provide: AuthService, useValue: aSpy }
      ]
    })
    .compileComponents();

    routerSpy = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    authSpy = TestBed.inject(AuthService) as jasmine.SpyObj<AuthService>;
    fixture = TestBed.createComponent(LoginMedicoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should navigate to /medico on valid mock login', () => {
    component.dni = '12345678';
    component.clave = 'medico123';
    component.mockLogin();
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/medico']);
  });

  it('should set error on empty credentials in mock login', () => {
    component.dni = '';
    component.clave = '';
    component.mockLogin();
    expect(component.error).toBe('Credenciales inválidas');
    expect(routerSpy.navigate).not.toHaveBeenCalled();
  });
});
