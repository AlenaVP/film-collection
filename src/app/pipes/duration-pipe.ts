import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'duration',
})
export class DurationPipe implements PipeTransform {
  transform(value: number): string {
    if (isNaN(value)) throw new Error(`${value} is not a number`);

    const hourDuration = 60;
    const minutesAmount = value % hourDuration;
    const hoursAmount = (value - minutesAmount) / hourDuration;

    return `${hoursAmount ? `${hoursAmount}h ` : ''}${minutesAmount ? `${minutesAmount}min` : ''}`;
  }
}
