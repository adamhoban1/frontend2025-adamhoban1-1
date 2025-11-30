import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
export function checkBidEndDate(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
        const inputDate = new Date(control.value);
        const today = new Date();
        if (isNaN(inputDate.getTime())) {
            return { invalidDate: true };
        }
        if (inputDate < today) {
            return { dateInPast: true };
        }
        const maxFutureDate = new Date();
        maxFutureDate.setFullYear(today.getFullYear() + 100);
        if (inputDate > maxFutureDate) {
            return { dateTooFarInFuture: true };
        }
        return null;
    };
}