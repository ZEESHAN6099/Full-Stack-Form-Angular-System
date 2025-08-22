import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Input } from '@angular/core';
import { ToDoListService } from '../to-do-list/to-do-list.service';
import { ToDoListComponent } from '../to-do-list/to-do-list.component';
import { UserService } from '../user.service';
// import { ChildFormService } from './child-form.service';

@Component({
  selector: 'app-child-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './child-form.component.html',
  styleUrl: './child-form.component.css'
})
export class ChildFormComponent implements OnInit{

 
  constructor(public toDOListS: ToDoListService, private userService: UserService){};

   @Input() data:any;
  @Output() formSubmitted = new EventEmitter<any>();
  @Output() updateSuccess=new EventEmitter<any>();
  ngOnInit(): void {
       console.log(this.data)
       this.editForm()
  }

  showForm = false;

  formData = {
    userid: '',
    id: '',
    title: '',
    body: ''
  };

  public toggleForm() {
    this.showForm = !this.showForm;
  }
    
  editForm(){
    this.formData.id = this.data.id;
    this.formData.title = this.data.title;  // Changed from this.data.title to this.data.Title
    this.formData.body = this.data.body;
    this.formData.userid = this.data.userId;  // Added this line to set userId
  }
   updateData(id: any ,formData: any){
    this.toDOListS.updateData(id,formData).subscribe(result=>{
    console.log(result);
    });
  }
  // updateFormData(){
  //   if(this.formData) {
  //      this.toDoListService.updateData(this.formData.id, this.formData).subscribe(res=>{
  //       console.log(res);
  //       this.updateSuccess.emit(res);

  //       const index = this.UPDATEDATA.posts.findIndex((post: any) => post.id == this.formData.id);
  //       if(index !== -1) {
  //         this.UPDATEDATA.posts[index] = { ...this.formData };
  //       }
  //     });
  //   }
  // }
  updateFormData() {

 
  this.formData['userid'] = this.userService.user_id;
  this.toDOListS.updateData(this.formData.id, this.formData).subscribe(res => {
    console.log(res);
    this.updateSuccess.emit(res);
  });
}
  onSubmit() {
    console.log('Form submitted:', this.formData);
    alert('Form submitted successfully!');
    this.formData = {
      userid: '',
      id: '',
      title: '',
      body: ''
    };
    this.formSubmitted.emit(false);
  }
  cancelForm() {
    this.formSubmitted.emit(false);

  }
}
