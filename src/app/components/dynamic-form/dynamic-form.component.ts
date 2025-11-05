import { Component, Input, Output, EventEmitter, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormControl } from '@angular/forms';
import { FormSchema, FormField, FormSubmission } from '../../interfaces/form-field.interface';
import { FormValidationService } from '../../services/form-validation.service';

@Component({
  selector: 'app-dynamic-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './dynamic-form.component.html',
  styleUrl: './dynamic-form.component.css'
})
export class DynamicFormComponent implements OnInit {
  @Input() schema!: FormSchema;
  @Output() formSubmit = new EventEmitter<FormSubmission>();
  @Output() formChange = new EventEmitter<any>();

  dynamicForm!: FormGroup;
  fields: FormField[] = [];
  openDropdowns: { [key: string]: boolean } = {};

  constructor(
    private fb: FormBuilder,
    private validationService: FormValidationService
  ) {}

  ngOnInit() {
    this.buildForm();
  }

  private buildForm() {
    if (!this.schema || !this.schema.fields) {
      return;
    }

    const formControls: { [key: string]: FormControl } = {};
    
    this.schema.fields.forEach(field => {
      const validators = this.validationService.getValidators(field);
      const defaultValue = this.getDefaultValue(field);
      formControls[field.name] = new FormControl(defaultValue, validators);
    });

    this.dynamicForm = this.fb.group(formControls);
    
    this.dynamicForm.valueChanges.subscribe(values => {
      this.fields = this.schema.fields
      this.formChange.emit(values);
    });

    this.fields = this.schema.fields
  }

  private getDefaultValue(field: FormField): any {
    if (field.defaultValue !== undefined) {
      return field.defaultValue;
    }

    switch (field.type) {
      case 'checkbox':
        return false;
      case 'multiselect':
      case 'dropdown-multi':
        return [];
      case 'dropdown':
        return '';
      case 'number':
        return 0;
      default:
        return '';
    }
  }

  getFieldError(fieldName: string): string {
    const control = this.dynamicForm.get(fieldName);
    const field = this.schema.fields.find(f => f.name === fieldName);
    
    if (control && field && control.invalid && control.touched) {
      return this.validationService.getErrorMessage(field, control);
    }
    
    return '';
  }

  isFieldInvalid(fieldName: string): boolean {
    const control = this.dynamicForm.get(fieldName);
    return control ? control.invalid && control.touched : false;
  }

  onCheckboxChange(fieldName: string, event: Event) {
    const target = event.target as HTMLInputElement;
    this.dynamicForm.get(fieldName)?.setValue(target.checked);
  }

  onFieldBlur(fieldName: string) {
    this.dynamicForm.get(fieldName)?.markAsTouched();
  }

  onMultiselectChange(fieldName: string, option: any, event: Event) {
    const target = event.target as HTMLInputElement;
    const control = this.dynamicForm.get(fieldName);
    const currentValue: any[] = control?.value || [];
    
    if (target.checked) {
      control?.setValue([...currentValue, option]);
    } else {
      control?.setValue(currentValue.filter(item => item !== option));
    }
  }

  getFieldOptions(field: FormField): any[] {
    return field.options || [];
  }

  onSubmit() {
    if (this.dynamicForm.valid) {
      const submission: FormSubmission = {
        isValid: true,
        data: this.dynamicForm.value
      };
      this.formSubmit.emit(submission);
    } else {
      Object.keys(this.dynamicForm.controls).forEach(key => this.dynamicForm.get(key)?.markAsTouched());

      const submission: FormSubmission = {
        isValid: false,
        data: this.dynamicForm.value
      };
      this.formSubmit.emit(submission);
    }
  }

  resetForm() {
    this.dynamicForm.reset();
    this.schema.fields.forEach(field => {
      const defaultValue = this.getDefaultValue(field);
      this.dynamicForm.get(field.name)?.setValue(defaultValue);
    });
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: any) {
    const target = event.target as HTMLElement;
    if (!target.closest('.multi-select-dropdown')) {
      this.openDropdowns = {};
    }
  }

  toggleMultiDropdown(fieldName: string) {
    this.openDropdowns[fieldName] = !this.openDropdowns[fieldName];
  }

  getMultiSelectDisplayText(fieldName: string): string {
    const selectedValues = this.dynamicForm.get(fieldName)?.value || [];
    if (!Array.isArray(selectedValues) || selectedValues.length === 0) {
      return 'Select options...';
    }
    return selectedValues.join(', ');
  }

  isMultiDropdownChecked(fieldName: string, optionValue: any): boolean {
    const selectedValues = this.dynamicForm.get(fieldName)?.value || [];
    return selectedValues.includes(optionValue);
  }

  onMultiDropdownChange(fieldName: string, optionValue: any, event: any) {
    const control = this.dynamicForm.get(fieldName);
    const currentValues = control?.value || [];
    const newValues = event.target.checked 
      ? [...currentValues, optionValue]
      : currentValues.filter((value: any) => value !== optionValue);
    
    control?.setValue(newValues);
  }
}
