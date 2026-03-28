// department.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, retry, timeout } from 'rxjs/operators';

// Define the Department interface
export interface Department {
  id: number;
  name: string;
  description?: string;
  manager?: string;
  employeeCount?: number;
  createdAt?: Date;
  updatedAt?: Date;
}

@Injectable({
  providedIn: 'root' // This makes the service available throughout the app
})
export class DepartmentService {
  // API endpoint - update with your actual backend URL
  private apiUrl = 'http://localhost:5037/api/Departments';
  
  // Optional: Add headers if needed (e.g., for authentication)
  private httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
      // 'Authorization': 'Bearer your-token-here' // Add if using authentication
    })
  };

  constructor(private http: HttpClient) { }

  /**
   * Get all departments
   * @returns Observable of Department array
   */
  getDepartments(): Observable<Department[]> {
    return this.http.get<Department[]>(this.apiUrl)
      .pipe(
        catchError(this.handleError)
      );
  }
  // getDepartments(): Observable<Department[]> {
  //   return this.http.get<Department[]>(this.apiUrl)
  //     .pipe(
  //       timeout(10000), // 10 second timeout
  //       retry(2), // Retry up to 2 times on failure
  //       catchError(this.handleError)
  //     );
  // }

  /**
   * Get a single department by ID
   * @param id - Department ID
   * @returns Observable of Department
   */
  getDepartmentById(id: number): Observable<Department> {
    return this.http.get<Department>(`${this.apiUrl}/${id}`)
      .pipe(
        timeout(10000),
        retry(2),
        catchError(this.handleError)
      );
  }

  /**
   * Create a new department
   * @param department - Department object without id
   * @returns Observable of created Department
   */
  createDepartment(department: Omit<Department, 'id'>): Observable<Department> {
    return this.http.post<Department>(this.apiUrl, department, this.httpOptions)
      .pipe(
        catchError(this.handleError)
      );
  }

  /**
   * Update an existing department
   * @param id - Department ID
   * @param department - Updated department data
   * @returns Observable of updated Department
   */
  updateDepartment(id: number, department: Partial<Department>): Observable<Department> {
    return this.http.put<Department>(`${this.apiUrl}/${id}`, department, this.httpOptions)
      .pipe(
        catchError(this.handleError)
      );
  }

  /**
   * Delete a department by ID
   * @param id - Department ID
   * @returns Observable of void
   */
  deleteDepartment(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, this.httpOptions)
      .pipe(
        catchError(this.handleError)
      );
  }

  /**
   * Search departments by name
   * @param name - Search term
   * @returns Observable of Department array
   */
  searchDepartments(name: string): Observable<Department[]> {
    return this.http.get<Department[]>(`${this.apiUrl}/search?name=${name}`)
      .pipe(
        timeout(10000),
        catchError(this.handleError)
      );
  }

  /**
   * Get departments with pagination
   * @param page - Page number (0-indexed)
   * @param size - Page size
   * @returns Observable of paginated departments
   */
  getDepartmentsPaginated(page: number, size: number): Observable<{ content: Department[], totalElements: number }> {
    return this.http.get<{ content: Department[], totalElements: number }>(
      `${this.apiUrl}?page=${page}&size=${size}`
    ).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Error handler for HTTP requests
   * @param error - HttpErrorResponse
   * @returns Observable throwing an error
   */
  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An unknown error occurred!';
    
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Client Error: ${error.error.message}`;
    } else {
      // Server-side error
      switch (error.status) {
        case 0:
          errorMessage = 'Unable to connect to the server. Please check your network connection.';
          break;
        case 400:
          errorMessage = 'Bad request. Please check the data you submitted.';
          break;
        case 401:
          errorMessage = 'Unauthorized. Please log in again.';
          break;
        case 403:
          errorMessage = 'Forbidden. You don\'t have permission to perform this action.';
          break;
        case 404:
          errorMessage = 'Department not found.';
          break;
        case 500:
          errorMessage = 'Server error. Please try again later.';
          break;
        default:
          errorMessage = `Server Error (${error.status}): ${error.message}`;
      }
    }
    
    console.error('DepartmentService Error:', error);
    return throwError(() => new Error(errorMessage));
  }
}