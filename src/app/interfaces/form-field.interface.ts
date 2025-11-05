export interface ValidationRule {
  pattern?: string;
  message?: string;
  min?: number;
  max?: number;
  minLength?: number;
  maxLength?: number;
}

export interface FormField {
  label: string;
  name: string;
  type: 'text' | 'email' | 'password' | 'number' | 'date' | 'textarea' | 'dropdown' | 'dropdown-multi' | 'multiselect' | 'checkbox' | 'radio';
  required?: boolean;
  validation?: ValidationRule;
  options?: string[] | { value: any; label: string }[];
  placeholder?: string;
  disabled?: boolean;
  readonly?: boolean;
  defaultValue?: any;
}

export interface FormSchema {
  title: string;
  description?: string;
  fields: FormField[];
}

export interface FormSubmission {
  isValid: boolean;
  data: { [key: string]: any };
}
