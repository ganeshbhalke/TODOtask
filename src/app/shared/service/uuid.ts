import { Injectable } from "@angular/core";




@Injectable({
    providedIn:'root'
})


export class UidSerVices{

    constructor(){}

    uuid(){
        return Date.now().toString()
    }
}