
import { Component } from '@angular/core';
import { ProductsService } from '../../services/products.service';
import { jsDocComment } from '@angular/compiler';
import { JsonPipe } from '@angular/common';
import { Product } from '../../models/product';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-all-products',
  templateUrl: './all-products.component.html',
  styleUrls: ['./all-products.component.css']
})
export class AllProductsComponent {
  products:Product[]=[]
  categories:string[]=[]
  loading:boolean = false;
  base64:any='';
  isModalOpen: boolean = false;
  form!:FormGroup
  cartProducts:any[]=[]
  constructor(private service:ProductsService, private build:FormBuilder){}
  
  ngOnInit():void{
    this.form=this.build.group({
    title:['',[Validators.required]],
    price:['',[Validators.required]],
    category:['',[Validators.required]],
    description:['',[Validators.required]],
    image:['',[Validators.required]]
    })

    this.getProducts()
    this.getCategories()
  }

  getProducts() {
    this.loading = true
    this.service.getAllProducts().subscribe((res:any) => {
      this.products = res
      this.loading = false
     } , error => {
      this.loading = false
      alert( error)
     }   )
  }

  getCategories() {
    this.loading = true
    this.service.getAllCategories().subscribe((res:any) => {
      this.categories = res
      this.loading = false
     } , error => {
      this.loading = false
      alert( error)
     })
  }
 
  filterCategory(event:any) {
    let value = event.target.value;
   (value == "all") ? this.getProducts() : this.getProductsCategory(value)
   
  }
  getProductsCategory(keyword:string) {
    this.loading = true
    this.service.getProductsByCategory(keyword).subscribe((res:any) => {
      this.loading = false
      this.products = res
    })
  }
  addToCart(event:any){
  if("cart" in localStorage){
    this.cartProducts = JSON.parse(localStorage.getItem("cart")!)
    let exist = this.cartProducts.find(item => item.item.id == event.item.id)
    if(exist){
      alert("product is already in your cart")
    }else{
    this.cartProducts.push(event)
    localStorage.setItem("cart", JSON.stringify(this.cartProducts))
    }
  } else{
    this.cartProducts.push(event)
    localStorage.setItem("cart", JSON.stringify(this.cartProducts))
    
  } 
 }

getSelectedCategory(event:any){
  this.form.get('category')?.setValue(event.target.value)
  console.log(this.form)
}

getImagePath(event: any) {
  const file = event.target.files[0];  // Correct the typo here
  const reader = new FileReader();
  reader.readAsDataURL(file);
  reader.onload = () => {
    this.base64 = reader.result;
    this.form.get('image')?.setValue("uhuhu")
    console.log(this.base64)

  };
}



addProduct(){
  const model=this.form.value
  this.service.createProduct(model).subscribe(res =>{
  alert("add product success")  
  console.log(this.form)
})
}
openModal() {
  this.isModalOpen = true; // Ouvre la modale
}

}