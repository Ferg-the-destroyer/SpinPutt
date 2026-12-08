import { Injectable,signal } from '@angular/core';
import { Disc } from '../models/disc';
import { discs } from '../data/discs';

@Injectable({
  providedIn: 'root'
})
export class DiscService {

 private _discs = signal<Disc[]>(discs);

 discs = this._discs.asReadonly();

}