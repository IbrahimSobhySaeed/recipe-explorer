import { HttpInterceptorFn, HttpErrorResponse } from "@angular/common/http";
import { inject } from "@angular/core";
import { catchError, throwError } from "rxjs";
import { ErrorService } from "../services/error.service";

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const errorService = inject(ErrorService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let errorMessage = "An unknown error occurred";

      if (error.error instanceof ErrorEvent) {
        // Client-side error
        errorMessage = `Error: ${error.error.message}`;
      } else {
        // Server-side error
        switch (error.status) {
          case 400:
            errorMessage = "Bad Request: Invalid request parameters";
            break;
          case 401:
            errorMessage = "Unauthorized: Please check your API key";
            break;
          case 403:
            errorMessage = "Forbidden: Access denied";
            break;
          case 404:
            errorMessage = "Not Found: The requested resource was not found";
            break;
          case 500:
            errorMessage = "Internal Server Error: Please try again later";
            break;
          case 503:
            errorMessage =
              "Service Unavailable: The service is temporarily unavailable";
            break;
          default:
            errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
        }
      }

      errorService.setError(errorMessage);
      return throwError(() => error);
    })
  );
};
