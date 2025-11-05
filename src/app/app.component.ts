import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { DynamicFormComponent } from './components/dynamic-form/dynamic-form.component';
import { FormSchema, FormSubmission } from './interfaces/form-field.interface';
import { FORM_SCHEMAS } from './data/form-schemas';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, DynamicFormComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Dynamic Form Demo';
  
  selectedSchemaIndex = 0;
  lastSubmission: FormSubmission | null = null;
  formSchemas: FormSchema[] = FORM_SCHEMAS;

  get currentSchema(): FormSchema {
    return this.formSchemas[this.selectedSchemaIndex];
  }

  selectSchema(index: number) {
    this.selectedSchemaIndex = index;
    this.lastSubmission = null;
  }

  onFormSubmit(submission: FormSubmission) {
    this.lastSubmission = submission;
    console.log('Form Submission:', submission);
    
    if (submission.isValid) {
      alert('Form submitted successfully!');
    } else {
      alert('Please fix errors');
    }
  }

  onFormChange(formData: any) {
    console.log('Form Data Changed:', formData);
  }

  getSubmissionJson(): string {
    return this.lastSubmission ? JSON.stringify(this.lastSubmission, null, 2) : '';
  }
}
