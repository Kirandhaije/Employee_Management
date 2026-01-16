import { Component } from '@angular/core';
import { Employee } from '../employee';
import { EmployeeService } from '../employee.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-create-employee',
  templateUrl: './create-employee.component.html',
  styleUrl: './create-employee.component.css'
})
export class CreateEmployeeComponent {
employee:Employee=new Employee();

constructor(private employeeService:EmployeeService,private route:Router){}

 onSubmit() {
  this.insertEmployee();
    console.log('Form submitted:', this.employee);
    // Here you can call your EmployeeService to save the employee
    // e.g. this.employeeService.createEmployee(this.employee).subscribe(...)
  }
 
  insertEmployee()
  {
    this.employeeService.createEmployee(this.employee).subscribe(data=>{
      this.goToEmployeeList();
      console.log(data)
    })
  }

  goToEmployeeList()
  {
    this.route.navigate(['/employees']);
     

  }
}
