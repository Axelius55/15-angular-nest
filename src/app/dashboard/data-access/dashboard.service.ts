import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { environment } from "../../../environments/environment.development";

interface User {
    id: string;
    email: string;
}

@Injectable({
    providedIn: 'root',
})
export class DashboardService {
    private _http = inject(HttpClient);

    getUsers(): Observable<User[]>{
        return this._http.get<User[]>(`${environment.API_URL}/users`);
    }
}