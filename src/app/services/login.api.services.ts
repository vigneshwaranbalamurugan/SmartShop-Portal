import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { LoginModel } from "../models/login.model";
import { baseUrl } from "../../environment";
@Injectable({
    providedIn: 'root'
})
export class LoginApiService{
    constructor(private http:HttpClient){

    }
    public loginApiCall(loginModel: LoginModel) {
        let url = baseUrl+'/auth/login';
        return this.http.post(url, loginModel);
    }
}

