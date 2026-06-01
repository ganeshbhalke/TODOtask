import { Injectable } from "@angular/core";



Injectable({
    providedIn:'root'
})

export interface Itodo{
    todoItem:string
    isComplated:boolean;
    todoId:string;

}