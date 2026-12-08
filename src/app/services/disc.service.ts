import { Injectable } from '@angular/core';
import { Disc } from '../models/disc';
import { discs } from '../data/discs';

@Injectable({
  providedIn: 'root'
})
export class DiscService {

  getDiscs(): Disc[] {
    return discs;
  }

}