import { Component } from '@angular/core';
import { Employee } from '../employee';
import { EmployeeService } from '../employee.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html',
  styleUrl: './employee-list.component.css'
})
export class EmployeeListComponent {

  employees:Employee[]=[];
  
  constructor(private employeeService:EmployeeService, private router:Router){}
  ngOnInit():void{
 this.getEmployee();
}
private getEmployee(){
this.employeeService.getEmployeeList().subscribe(data=>{
  this.employees=data;
})
}

 updateEmployee(id:number){
 
   this.router.navigate(['update_employee',id]); 
  }

   deleteEmployee(id:number){
 
   this.employeeService.deleteEmployeeById(id).subscribe(data=>{
    console.log(data);
    this.getEmployee();
   })
  }

      viewEmployee(id:number){
 
  //  this.employeeService.getEmployeeById(id).subscribe(data=>{
  //   console.log(data);
  //   this.getEmployee();
  // })
  this.router.navigate(['employee-details', id]);

  }
}
