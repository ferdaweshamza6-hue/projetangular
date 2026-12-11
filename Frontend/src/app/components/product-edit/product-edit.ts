import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product';
@Component({
selector: 'app-product-edit',
imports: [ReactiveFormsModule, RouterLink],
templateUrl: './product-edit.html',
styleUrl: './product-edit.css'
})
export class ProductEdit implements OnInit {
private fb = inject(FormBuilder);
private productService = inject(ProductService);
private router = inject(Router);

private route = inject(ActivatedRoute);
productId = 0;
loaded = signal(false);
productForm = this.fb.nonNullable.group({
name: ['', Validators.required],
price: [0, [Validators.required, Validators.min(0.01)]],
description: ['']
});
ngOnInit(): void {
this.productId = Number(this.route.snapshot.paramMap.get('id'));
this.productService.getProductById(this.productId).subscribe({
next: product => {
this.productForm.patchValue(product); // pre-fill the form
this.loaded.set(true);
},
error: () => this.router.navigate(['/products']) // unknown id: back to the list
});
}
onSubmit(): void {
if (this.productForm.valid) {
this.productService.updateProduct(this.productId, this.productForm.getRawValue()).subscribe(() =>
{
this.router.navigate(['/products']);
});
}
}
}