import { FormGroup } from '@angular/forms';
// custom validator to check that two fields match
export function positiveNumber(controlName: string) {
    return (formGroup: FormGroup) => {
        const control = formGroup.controls[controlName];
        // set error on matchingControl if validation fails
        if (control.value < 0) {
            control.setErrors(null);
        } else {
            control.setErrors({ positiveNumber: true });
        }
    }
}