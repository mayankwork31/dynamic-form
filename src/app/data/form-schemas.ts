import { FormSchema } from '../interfaces/form-field.interface';

export const FORM_SCHEMAS: FormSchema[] = [
  {
    title: "User Registration",
    description: "Create your account by filling out the form below",
    fields: [
      {
        label: "Full Name",
        name: "fullName",
        type: "text",
        required: true,
        placeholder: "Enter your full name"
      },
      {
        label: "Email",
        name: "email",
        type: "email",
        required: true,
        validation: {
          pattern: "^[a-zA-Z0-9+_.-]+@[a-zA-Z0-9.-]+$",
          message: "Invalid email address"
        },
        placeholder: "your.email@example.com"
      },
      {
        label: "Password",
        name: "password",
        type: "password",
        required: true,
        validation: {
          minLength: 8,
          message: "Password must be at least 8 characters"
        }
      },
      {
        label: "Date of Birth",
        name: "dob",
        type: "date",
        required: true
      },
      {
        label: "Gender",
        name: "gender",
        type: "dropdown",
        options: ["Male", "Female", "Other", "Prefer not to say"],
        required: true
      },
      {
        label: "Preferred Contact Method",
        name: "contactMethod",
        type: "radio",
        options: ["Email", "Phone", "SMS", "Post"],
        required: true
      },
      {
        label: "Hobbies (Checkboxes)",
        name: "hobbies",
        type: "multiselect",
        options: ["Reading", "Sports", "Music", "Travel", "Gaming", "Cooking"]
      },
      {
        label: "Skills (Multi-Select Dropdown)",
        name: "skills",
        type: "dropdown-multi",
        options: ["JavaScript", "TypeScript", "Angular", "React", "Vue", "Node.js", "Python", "Java", "C#"],
        required: true
      },
      {
        label: "Subscribe to newsletter",
        name: "subscribe",
        type: "checkbox"
      },
      {
        label: "About Yourself",
        name: "about",
        type: "textarea",
        placeholder: "Tell us about yourself..."
      }
    ]
  },
  {
    title: "User Registration 2",
    description: "Create your account by filling out the form below",
    fields: [
      {
        label: "Full Name",
        name: "fullName",
        type: "text",
        required: true,
        placeholder: "Enter your full name"
      },
      {
        label: "Email",
        name: "email",
        type: "email",
        required: true,
        validation: {
          pattern: "^[a-zA-Z0-9+_.-]+@[a-zA-Z0-9.-]+$",
          message: "Invalid email address"
        },
        placeholder: "your.email@example.com"
      },
      {
        label: "Password",
        name: "password",
        type: "password",
        required: true,
        validation: {
          minLength: 8,
          message: "Password must be at least 8 characters"
        }
      },
      {
        label: "Date of Birth",
        name: "dob",
        type: "date",
        required: true
      },
      {
        label: "Gender",
        name: "gender",
        type: "dropdown",
        options: ["Male", "Female", "Other", "Prefer not to say"],
        required: true
      },
      {
        label: "Hobbies (Checkboxes)",
        name: "hobbies",
        type: "multiselect",
        options: ["Reading", "Sports", "Music", "Travel", "Gaming", "Cooking"]
      },
      {
        label: "Skills (Multi-Select Dropdown)",
        name: "skills",
        type: "dropdown-multi",
        options: ["JavaScript", "TypeScript", "Angular", "React", "Vue", "Node.js", "Python", "Java", "C#"],
        required: true
      },
      {
        label: "Subscribe to newsletter",
        name: "subscribe",
        type: "checkbox"
      },
      {
        label: "About Yourself",
        name: "about",
        type: "textarea",
        placeholder: "Tell us about yourself..."
      }
    ]
  }
];
