import { Component,computed,signal,inject } from '@angular/core';
import { DiscService } from '../services/disc.service';




@Component({
  selector: 'app-disc-roulette',
  imports: [],
  templateUrl: './disc-roulette.html',
  styleUrl: './disc-roulette.css',
})
export class DiscRoulette {

  private discService = inject(DiscService);

  discs = this.discService.getDiscs();
  
  spinCount = signal(0);

  spinMessage = computed(() => {
  const count = this.spinCount();

  if (count === 0) {
    return 'Ready to spin!';
  }

  if (count === 1) {
    return 'You have spun 1 time.';
  }

  return `You have spun ${count} times.`;
});
  spin() {
  this.spinCount.update(count => count + 1);
}


}

