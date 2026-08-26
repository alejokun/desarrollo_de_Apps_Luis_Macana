import { HttpClient } from '@angular/common/http';
import { Service } from '@angular/core';

export class Data {
constructor(private http: HttpClient) {}

    urlbase: string = 'https://rickandmortyapi.com/api/character';
    
    obtenerPjs() {
    return this.http.get(this.urlbase);



}


}
