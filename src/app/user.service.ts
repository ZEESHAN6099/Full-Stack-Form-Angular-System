import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { LoginModel, AuthResponse, DummyUser, DUMMY_USERS } from './user.model';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})

export class UserService {
    // users=DUMMY_USERS;
  user_id: any = "";
  private currentUser: DummyUser | null = null;

  constructor(private http:HttpClient) { }
   url2:string="http://localhost:3000/auth/login";
  
  
  onLogin(obj:LoginModel):Observable<LoginModel>{
   return this.http.post<LoginModel>("https://api.freeproectapi.com/api/UserApp/login",obj);
  }
//   export const DUMMY_USERS: DummyUser[] = [
//   { id: 1, email: 'zees@gmail.com', password: 'Password123!' },
//   { id: 2, email: 'ali@gmail.com', password: 'Password1234!' },
//   { id: 3, email: 'ahmed@gmail.com', password: 'Password12345!' },
//   { id: 4, email: 'adil@gmail.com', password: 'Password12345!'}
// ];



  // authenticateUser(email: string, password:string): Observable<AuthResponse> {
  //   const user = DUMMY_USERS.find(u =>
  //     u.email === email && u.password === password
  //   );

  //   if (user) {
  //     this.currentUser = user;
  //     return of({
  //       success: true,
  //       user: user,
  //       message: 'Login successful!'
  //     });
  //   } else {
  //     return of({
  //       success: false,
  //       message: 'Invalid email or password. Please try again.'
  //     });
  //   }
  // }
  // authenticateUser(email:string,password:string): Observable <AuthResponse>{
  //   const user=DUMMY_USERS.find(u=>
    
  //     u.email===email && u.password===password  
  //   );
  //    if(user){
  //     this.currentUser=user;
  //     return of({
  //       success:true,
  //       user:user,
  //       message:'the login is success'


  //     }
  //     );
  //   }
  //     else {
  //     return of({
  //       success:false,
  //       message:'The login declined'
  //     });
  //     }
  // }
  

  authenticateUser(email: string, password: string): Observable<any> {
  const loginData = { email, password };
  return this.http.post<AuthResponse>('http://localhost:3000/auth/login', loginData).pipe(
    catchError((error) => {
      console.error('Login error:', error);
      throw error;
    })
  );
}
// authenticateUser11(email: string, password: string): Observable<any> {
//   const loginData = { email, password };
//   return this.http.post<AuthResponse>('http://localhost:3000/auth/login', loginData).pipe(
//     catchError((error) => {
//       console.error('Login error:', error);
//       throw error;
//     })
//   );
// }
 checkEmailExists(email: string): Observable<any> {
   return this.http.get(`http://localhost:3000/signup?email=${encodeURIComponent(email)}`);

 }



  //  addUser(email: string, password: string): void {
  //   const newId = this.users.length > 0 ? Math.max(...this.users.map(u => u.id)) + 1 : 1;
  //   const newUser: DummyUser = {
  //     id: newId,
  //     email,
  //     password
  //   };
  //   this.users.push(newUser); 
  //   console.log('User added to DUMMY_USERS:', newUser);
  //   console.log('Current DUMMY_USERS:', this.users);
  // }

  // getUsers(): DummyUser[] {
  //   return this.users;
  // }
//   addUser(email: string, password: string): void {
//   const newId = DUMMY_USERS.length > 0 ? Math.max(...DUMMY_USERS.map(u => u.id)) + 1 : 1;
//   const newUser: DummyUser = {
//     id: newId,
//     email,
//     password,
//   };
//   DUMMY_USERS.push(newUser);
// }
  addUser(email: string, password: string,fullname: string): Observable<any> {

    const userData = { email, password,fullname }; 
    return this.http.post('http://localhost:3000/signup', userData).pipe(

      catchError((error) => {
        console.error('SignUp error:', error);
        throw error;
      })
    );
  }
  
  registerUser(fullname: string, email: string, password: string): Observable<any> {
     let nestSignupUrl = "http://localhost:3000/signup";  // Changed endpoint to /auth/user since database table was renamed
    const userData = { fullname, email, password };
    return this.http.post(nestSignupUrl, userData, { responseType: 'json' }).pipe(
      catchError((error) => {
        console.error('Signup error:', error);
        // If error is a parsing error, provide a more user-friendly message
        if (error.error instanceof ProgressEvent && error.status === 200) {
          // This is likely a parsing error - server returned non-JSON
          throw new Error('Server returned invalid response format. Please try again.');
        }
        throw error;
      })
    );
  }
  // getCurrentUser(): DummyUser | null {
  //   return this.currentUser;
  // }

  logout(): void {
    this.currentUser = null;
  }
  isAuthenticated(): boolean {
    return this.currentUser !== null;
  }


   getLogin(email: string){
  this.http.get(this.url2);
 }
}
