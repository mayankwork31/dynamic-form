import { Injectable } from '@angular/core';
import { AbstractControl, ValidatorFn, Validators } from '@angular/forms';
import { FormField } from '../interfaces/form-field.interface';

@Injectable({
  providedIn: 'root'
})
export class FormValidationService {

  getValidators(field: FormField): ValidatorFn[] {
    const validators: ValidatorFn[] = [];

    if (field.required) {
      validators.push(Validators.required);
    }

    if (field.validation) {
      const validation = field.validation;
      if (validation.pattern) validators.push(Validators.pattern(validation.pattern));
      if (validation.minLength !== undefined) validators.push(Validators.minLength(validation.minLength));
      if (validation.maxLength !== undefined) validators.push(Validators.maxLength(validation.maxLength));
      if (validation.min !== undefined) validators.push(Validators.min(validation.min));
      if (validation.max !== undefined) validators.push(Validators.max(validation.max));
    }

    if (field.type === 'email') {
      validators.push(Validators.email);
    }

    if (field.required && (field.type === 'multiselect' || field.type === 'dropdown-multi')) {
      validators.push(this.notEmptyValidator);
    }

    if (field.required && field.type === 'dropdown') {
      validators.push(this.notEmptyValidator);
    }

    return validators;
  }

  getErrorMessage(field: FormField, control: AbstractControl): string {
    if (!control.errors) return '';

    if (field.validation?.message && control.errors['pattern']) {
      return field.validation.message;
    }

    const errors = control.errors;
    if (errors['required']) return `${field.label} is required`;
    if (errors['email']) return 'Please enter a valid email address';
    if (errors['pattern']) return `${field.label} format is invalid`;
    if (errors['minlength']) return `${field.label} must be at least ${errors['minlength'].requiredLength} characters`;
    if (errors['maxlength']) return `${field.label} cannot exceed ${errors['maxlength'].requiredLength} characters`;
    if (errors['min']) return `${field.label} must be at least ${errors['min'].min}`;
    if (errors['max']) return `${field.label} cannot exceed ${errors['max'].max}`;

    return `${field.label} is invalid`;
  }

  notEmptyValidator(control: AbstractControl) {
    const value = control.value;
    const isEmptyArray = Array.isArray(value) && value.length === 0;
    const isEmptyValue = value === null || value === undefined || value === '';

    return (isEmptyArray || isEmptyValue) ? { required: true } : null;
  }
}
