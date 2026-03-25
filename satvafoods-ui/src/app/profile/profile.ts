import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile {

  user:any = {};
  editMode = false;

  constructor(private http:HttpClient, private router:Router){}

  ngOnInit(){

    const userId = localStorage.getItem("userId");

    if(!userId){
      alert("Please login first");
      this.router.navigate(['/login']);
      return;
    }

    this.http.get("http://localhost:8081/api/users/" + userId)
    .subscribe(data=>{
      this.user = data;
    });

  }

  enableEdit(){
    this.editMode = true;
  }

  updateProfile(){

    const userId = localStorage.getItem("userId");

    this.http.put("http://localhost:8081/api/users/update/" + userId, this.user)
    .subscribe(()=>{

      alert("Details updated successfully");

      localStorage.setItem("username", this.user.name);

      this.editMode = false;

    });

  }

}