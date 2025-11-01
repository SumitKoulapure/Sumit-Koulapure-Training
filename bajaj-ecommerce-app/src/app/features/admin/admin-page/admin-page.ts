import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'bajaj-admin-page',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './admin-page.html',
  styleUrl: './admin-page.css',
})
export class AdminPage {
  registerForm!: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder) {
    this.registerForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      sku: ['', Validators.required],
      description: ['', [Validators.required, Validators.minLength(10)]],
      price: ['', [Validators.required, Validators.min(1)]],
      discount: ['', [Validators.min(0), Validators.max(100)]],
      categoryId: ['', Validators.required],
      brand: ['', Validators.required],
      color: ['', Validators.required],
      material: ['', Validators.required],
      warranty: ['', Validators.required],
      stock: ['', [Validators.required, Validators.min(1)]],
      rating: ['', [Validators.min(0), Validators.max(5)]],
      numReviews: ['', [Validators.min(0)]],
      isFeatured: [false],
    });
  }

  get f() {
    return this.registerForm.controls;
  }

  onSubmit() {
    this.submitted = true;

    if (this.registerForm.invalid) {
      return;
    }

    console.log('Product Registered:', this.registerForm.value);
    alert('Product Registered Successfully!');
    this.registerForm.reset();
    this.submitted = false;
  }
}
