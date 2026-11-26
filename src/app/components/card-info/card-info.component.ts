import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-card-info',
  templateUrl: './card-info.component.html',
  styleUrls: ['./card-info.component.scss']
})
export class CardInfoComponent implements OnInit{

  // preparamos @input en esta sesion d
  @Input()infoBerdo!:any; // any --> es cualquier tipo de dato

  // emitir info al padre
  @Output() enviaAlOnce= new EventEmitter() // Event... es una clase de typeScript


  constructor(){}

  ngOnInit(): void {
    console.log(this.infoBerdo);
    
    
  }

  // envia informacion al padre 
  enviarInfo(info:any){
    this.enviaAlOnce.emit(info)
    
  }

}
