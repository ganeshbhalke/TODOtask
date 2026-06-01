import { Component, ElementRef, EventEmitter, inject, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { UidSerVices } from '../../service/uuid';
import { Itodo } from '../../modules/todo';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit,OnChanges {

  @ViewChild('todoItem')todoItem!:ElementRef
  @ViewChild('isComplated')isComplated!:ElementRef

@Input()getEditobj!:Itodo
  @Output() emitNewTodo:EventEmitter<Itodo>=new EventEmitter<Itodo>()
  @Output() emitUpdateTodo:EventEmitter<Itodo>=new EventEmitter<Itodo>()
isInEditMode:boolean=false

    private Uuids=inject(UidSerVices)
  constructor(

  ) { }


  ngOnChanges(changes: SimpleChanges): void {
    console.log(changes);
    if(!!changes['getEditobj'].currentValue){
      this.isInEditMode=true
      this.todoItem.nativeElement.value=this.getEditobj.todoItem
      this.isComplated.nativeElement.value=this.getEditobj.isComplated
    }
    
  }

  ngOnInit(): void {
  }



  onUpdate(){
  let UpdateObj={
    todoItem:this.todoItem.nativeElement.value,
    isComplated:this.isComplated.nativeElement.value,
    todoId:this.getEditobj.todoId
  }
      console.log(UpdateObj);
      this.emitUpdateTodo.emit(UpdateObj)
      this.todoItem.nativeElement.value=''
      this.isComplated.nativeElement.value=''
      this.isInEditMode=false

      
  }


  onAddTodo(){
    let newobj={
      todoItem:this.todoItem.nativeElement.value,
      isComplated:this.isComplated.nativeElement.value=='true'?true:false,
      todoId:this.Uuids.uuid()
    }

    console.log(newobj);
    this.emitNewTodo.emit(newobj)
    this.todoItem.nativeElement.value=''
    this.isComplated.nativeElement.value='true'
    
  }

}
