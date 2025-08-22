import { Component, ViewChild, Output } from '@angular/core';
import { ToDoListService } from './to-do-list.service';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule,FormGroup,FormBuilder,FormControl } from '@angular/forms';
import { BrowserModule, Title } from '@angular/platform-browser';
import { Validators } from '@angular/forms';
import { RouterOutlet, RouterLink } from '@angular/router';
import { ChildFormComponent } from '../child-form/child-form.component';
import { UserService } from '../user.service';
@Component({
  selector: 'app-to-do-list',
  imports: [CommonModule,ReactiveFormsModule,RouterLink,ChildFormComponent],
  templateUrl: './to-do-list.component.html',
  styleUrl: './to-do-list.component.css'
})
export class ToDoListComponent {
  @ViewChild('childForm') childForm!: ChildFormComponent;
 
 showForm=false;
  
 constructor(public toDOList: ToDoListService, private userService: UserService){}

  headers = ["User Id","ID","Title","Body","Action"]
  public isEdit: boolean = false;
  toggleForm() {
    this.showForm = !this.showForm;
  }
  
  showChildForm() {
    if (this.childForm) {
      this.childForm.toggleForm();
    }
  }
  
  form = new FormGroup({
    id: new FormControl(null, {
      validators: [Validators.required],
    }),
    title: new FormControl('', {
      validators: [Validators.required, Validators.minLength(6)],
    }),
    body: new FormControl('', {
      validators: [Validators.required, Validators.minLength(10)],
    })
  });


  get idisInvalid() {
    return this.form.controls.id.touched && this.form.controls.id.invalid;
  }
  get titleisInvalid() {
    return this.form.controls.title.touched && this.form.controls.title.invalid;
  }
  get bodyisInvalid() {
    return this.form.controls.body.touched && this.form.controls.body.invalid;
  }
   
 
  ngOnInit() {
    this.toDOList.getPosts().subscribe( data =>{
      this.toDOList.posts = data;
    })

    this.toDOList.subject.subscribe(x=>{
      this.toDOList.post = x;
      this.setFormValue();
    })
  }

  deletePost(id:number){
    this.toDOList.deletePost(id).subscribe(result => {
      this.toDOList.posts.splice(id-1,1)
    })
  }

  onUpdateSuccess(result: any) {
  const index = this.toDOList.posts.findIndex((post: any) => post.id == this.toDOList.post.id);
  if(index !== -1) {
    this.toDOList.posts[index] = result;
  }
  this.isEdit = false;
}


  updateData(id: any ,formData: any){
    this.toDOList.updateData(id,formData).subscribe(result=>{
    console.log(result);
    });
  }

  editToDOList(item: any){
    this.toDOList.post = item;
    this.isEdit = true
    this.toDOList.posts
    this.toDOList.subject.next(item);
    
  }

  openNewModal(){
    // this.isEdit = false;
    // this.form.reset();
  }

  onSubmit() {
    this.form.markAllAsTouched();
    if(this.form.invalid){
      console.log("INVALID ENTRY");
      return;
    }
    
    console.log('Value added:');
    if(this.form.valid) {
      let formData: any = this.form.value;
      formData['userid'] = this.userService.user_id;
      this.toDOList.sendData(formData).subscribe(res =>{
        console.log(res);
        this.toDOList.posts.unshift(formData);
      });
    }
    
  }

  updateFormData(){
    this.form.markAllAsTouched();
    if(this.form.invalid){
      console.log("INVALID ENTRY");
      return;
    }
    
    if(this.form.valid) {
      let formData :any= this.form.value;
      formData['userid'] = this.userService.user_id;
      this.toDOList.updateData(formData.id, formData).subscribe(res=>{
        console.log(res);

        const index = this.toDOList.posts.findIndex((post: any) => post.id == formData.id);
        if(index !== -1) {
          this.toDOList.posts[index] = { ...formData };
        }
      });
    }
  }

  setFormValue(){
    let post = this.toDOList.post;
    this.form.controls.id.setValue(post.id);
    this.form.controls.body.setValue(post.body);
    this.form.controls.title.setValue(post.title);
  }

  formClose(event: any) {
    this.isEdit = event;
  }

  }  


