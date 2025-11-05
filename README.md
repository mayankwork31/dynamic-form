# Dynamic Form Builder

Dynamic Form Component in Angular framework that renders form fields based on a configurable JSON schema. The component also supports multiple field types, validation rules, and is designed for reusability and scalability across different forms.

## Steps to Run the Application

1. Clone the repository: git clone https://github.com/mayankwork31/dynamic-form.git
2. Install dependencies: npm install
3. Start development server: ng serve
4. Open browser and navigate to `http://localhost:4200/`

## JSON Schema Format
The dynamic form accepts a JSON schema with the following structure:

```json
{
  "title": "Form Title",
  "description": "Optional form description",
  "fields": [
    {
      "label": "Field Label",
      "name": "fieldName",
      "type": "text|email|password|number|date|textarea|dropdown|dropdown-multi|multiselect|checkbox|radio",
      "required": true,
      "placeholder": "Optional placeholder",
      "validation": {
        "pattern": "regex pattern",
        "message": "custom error message",
        "min": 0,
        "max": 100,
        "minLength": 5,
        "maxLength": 255
      },
      "options": ["option1", "option2"],
      "disabled": false,
      "readonly": false,
      "defaultValue": "default value"
    }
  ]
}
```

## Example Output

When form is submitted successfully:
```json
{
  "isValid": true,
  "data": {
    "fullName": "Mayank Bhardwaj",
    "email": "mayank@gmail.com",
    "password": "password123",
    "dob": "1994-10-31",
    "gender": "Male",
    "contactMethod": "Email",
    "hobbies": ["Reading", "Sports"],
    "skills": ["JavaScript", "Angular"],
    "subscribe": true,
    "about": "Software developer"
  }
}
