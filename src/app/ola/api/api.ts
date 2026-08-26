import { Component } from '@angular/core';
import { Data } from '../services/data';
import { CommonModule} from '@angular/common';
@Component({
  selector: 'app-api',
  imports: [CommonModule],
  templateUrl: './api.html',
  styleUrl: './api.css',
})
export class Api {
  constructor(private data: Data) {}

  personajes : any[] = [];
  
  ngOnInit() {
    this.data.obtenerPjs().suscribe((response: any) => {
      this.personajes = response.results;
      console.log)(this.)
    };
  }
}
