import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Datainfo } from 'src/app/data/card.data';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  // controladores de los componentes

  titulo:string="dashboard"
  data:any= Datainfo

  constructor(){}
    // CONFig basica para componentes
    ngOnInit(): void {
      
    }

    //Recbibe del hijo 
    recibeDelHijo(infoDta:any){
      console.log(infoDta);
      
    }

  

}
