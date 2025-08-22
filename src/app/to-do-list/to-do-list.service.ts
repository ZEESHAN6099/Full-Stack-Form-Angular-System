import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class ToDoListService {

constructor(private http: HttpClient) { }
post: any;
subject = new Subject<any>();
posts: any;
url: string = "http://localhost:3000/tasks";
url2:string=" http://localhost:3000/auth/tasks";


getPosts(){
  return this.http.get(this.url)
}

deletePost(id: number) {
  return this.http.delete(`${this.url}/${id}`)
}
sendData(formData:any){
 return this.http.post('http://localhost:3000/tasks',formData)

}
addedData(formData:any){
  return this.http.post('http://localhost:3000/tasks',formData)
}
updateData(id: any, formData: any){
  return this.http.put(`${this.url}`,formData)
}



}
