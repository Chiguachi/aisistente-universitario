import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { Router } from "@angular/router";
import { AuthService } from "../auth.service";

@Component ({
  selector:"app-register",
  templateUrl: "./register.component.html",
  styleUrls:["./register.component.scss"]
})

export class RegisterComponent implements OnInit {

  // aqui ponemos la variable que va almacenar el formulario como tal
  public formregister!:FormGroup;
  public mostrarExito:boolean=false;
  public mensajeError = '';

  constructor(
    private fb: FormBuilder,
    private router:Router,
    private authService: AuthService
  ){}
  
  ngOnInit(): void {
    //Inicalizamos el Formulario
    this.amrabat_Public();
  }

  //Inicializamos el formulario
  
  amrabat_Public =() =>{
    this.formregister=this.fb.group({ // esto es la validacion
      nombre:["", [Validators.required]], // Formato Obligatorio
      email:["",[Validators.required, Validators.email]], // Formato Obligatorio ( Required )
      password:["", [Validators.required, Validators.minLength(6)]], // minimo 6 caracteres ( minLength )
      confirmarPassword:["",[Validators.required]] // Que sea obligatorio
    });
  }

  // metodo para registarr a los usuarios
  RegistrarUsuarios(){
    //Validamos que el formulario este completo
    // le ponemos un condicional
    if (this.formregister.invalid){
      this.formregister.markAllAsTouched();
      return;
    }

    const data = this.formregister.value;

    if(data.password !== data.confirmarPassword){
      this.mensajeError = "Las contraseñas no coinciden.";
      return;
    }

    const registrado = this.authService.register({
      nombre: data.nombre.trim(),
      email: data.email,
      password: data.password
    });

    if (!registrado) {
      this.mensajeError = "Ya existe una cuenta con ese correo.";
      return;
    }

    this.mensajeError = '';
    this.mostrarExito=true

    setTimeout(()=> {
      this.mostrarExito=false;
      this.router.navigate(['/auth/login'])
    },2500)
    

  }

  }