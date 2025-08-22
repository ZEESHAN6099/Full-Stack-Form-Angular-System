import { CommonModule, NgClass, NgIf } from '@angular/common';
import { Component,EventEmitter,Output } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormBuilder } from '@angular/forms';
import { FormGroup } from '@angular/forms';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-forms',
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './forms.component.html',
  styleUrl: './forms.component.css'
})

export class FormsComponent {


form=new FormGroup({
Fname: new FormControl('',{
  validators: [Validators.minLength(3),Validators.required],
}),

Lname: new FormControl('',{
  validators: [Validators.minLength(3),Validators.required],
}),

username: new FormControl('',{
  validators: [Validators.email,Validators.required],
}),
city: new FormControl('',{
  validators: [Validators.minLength(3),Validators.required],
}),
state: new FormControl('',{
  validators: [Validators.minLength(3),Validators.required],
}),
zip: new FormControl('', {
  validators: [Validators.minLength(3),Validators.required],
})


});


get FnameisInvalid() {
  return this.form.controls.Fname.touched && this.form.controls.Fname.invalid;
}
get LnameisInvalid() {
  return this.form.controls.Lname.touched && this.form.controls.Lname.invalid;
}
get usernameisInvalid() {
  return this.form.controls.username.touched && this.form.controls.username.invalid;
}
get cityisInvalid() {
  return this.form.controls.city.touched && this.form.controls.city.invalid;
}
get stateisInvalid() {
  return this.form.controls.state.touched && this.form.controls.state.invalid;
}
get zipisInvalid() {
  return this.form.controls.zip.touched && this.form.controls.zip.invalid;
}



onSubmit() {
  this.form.markAllAsTouched(); 
  if(this.form.invalid){

    console.log("INVALID ENTRY");
    return;
  }
  

  const enteredFname = this.form.value.Fname;
  const enteredLname = this.form.value.Lname;
  const enteredUser = this.form.value.username;
  const enteredCity = this.form.value.city;
  const enteredState = this.form.value.state;
  const enteredZip = this.form.value.zip;

  console.log('Form Submitted:');
  console.log(enteredFname, enteredLname, enteredUser, enteredCity, enteredState, enteredZip);
}
}
