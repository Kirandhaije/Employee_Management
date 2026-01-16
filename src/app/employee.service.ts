import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Employee } from './employee';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  
private baseURL = "http://localhost:8080/Employees";

private baseURL1 = "http://localhost:8080/employees";
private baseURL2 = "http://localhost:8080/employees";


constructor(private httpClient:HttpClient) { }

getEmployeeList(): Observable<Employee[]> {
  return this.httpClient.get<Employee[]>(this.baseURL);
}

createEmployee(employee: Employee): Observable<object> {
  return this.httpClient.post(this.baseURL1, employee);
}           

  getEmployeeById(id: number): Observable<Employee> {
    return this.httpClient.get<Employee>(`${this.baseURL2}/${id}`);
  }

updateEmployee(id:number, employee:Employee): Observable<Employee> {
  return this.httpClient.put<Employee>(`http://localhost:8080/employees/${id}`, employee);
}
  
deleteEmployeeById(id:number): Observable<object>
{
  return this.httpClient.delete<Employee>(`http://localhost:8080/employees/${id}`);
}

}
