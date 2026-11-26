import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit{
  public formlogin!: FormGroup;
  email: string = 'chigua@gmail.com';
  password: string = 'chigua23';
  islogin: boolean = true;
  mensajeError = '';

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService
  ){}

  ngOnInit(): void {
    this.amrabat_Public();
  }

  amrabat_Public=()=>{
    this.formlogin = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    })
  }

  IniciarSesion(){
    if (this.formlogin.invalid) {
      this.formlogin.markAllAsTouched();
      return;
    }

    const data = this.formlogin.value;
    const ingresoPermitido = this.authService.login(data.email, data.password);

    if (!ingresoPermitido) {
      this.islogin = false;
      this.mensajeError = 'Correo o contraseña incorrectos.';
      return;
    }

    this.islogin = true;
    this.mensajeError = '';
    this.router.navigate(['/pages/dashboard']);
  }
}
