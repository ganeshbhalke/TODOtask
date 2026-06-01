import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from '../../modules/todo';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {



  @Input()getTodos!:Itodo[]
  @Output()emitremoveId:EventEmitter<Itodo> =new EventEmitter<Itodo>()
  @Output()emitEditId:EventEmitter<Itodo> =new EventEmitter<Itodo>()
  constructor(
  ) { }

  ngOnInit(): void {
  }


onEdit(std:Itodo){
  console.log(std);
  
  this.emitEditId.emit(std)
}

  onRemove(std:Itodo){
this.emitremoveId.emit(std)

  }
}
