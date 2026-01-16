import { Component } from '@angular/core';
import { EmployeeService } from '../employee.service';
import { Employee } from '../employee';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-update-employee',
  templateUrl: './update-employee.component.html',
  styleUrl: './update-employee.component.css'
})
export class UpdateEmployeeComponent {
  id:number=0;
  employee:Employee=new Employee();
 constructor (private employeeService:EmployeeService, private router: ActivatedRoute, private route:Router)
 {}

ngOnInit(): void {
  this.id = this.router.snapshot.params['id'];
  this.employeeService.getEmployeeById(this.id).subscribe(data => {
    this.employee = data;
  });
}
 onSubmit() {
  this.employeeService.updateEmployee(this.id, this.employee).subscribe(() => {
    this.goToEmployeeList();
  });
}

 
   goToEmployeeList()
  {
    this.route.navigate(['/employees']);
     

  }
}
