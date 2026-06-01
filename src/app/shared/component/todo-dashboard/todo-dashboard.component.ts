import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../modules/todo';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {
  edittodoObj!: Itodo;

  constructor(
    private snackg:SnackbarService
  ) { }

  ngOnInit(): void {
  }


  todoArr:Itodo[]=[
    {
      todoItem:'Angular',
      isComplated:true,
      todoId:'123'
    },
    {
  todoItem: 'React',
  isComplated: false,
  todoId: '124'
},
{
  todoItem: 'Node JS',
  isComplated: true,
  todoId: '125'
},
{
  todoItem: 'JavaScript',
  isComplated: false,
  todoId: '126'
},
{
  todoItem: 'TypeScript',
  isComplated: true,
  todoId: '127'
},

  ]


getEditId(todo:Itodo){
  this.edittodoObj=todo
  console.log(todo);
}
  

getUpadetTodo(gana:Itodo){
  let getIndex=this.todoArr.findIndex(n=>n.todoId === gana.todoId)
  this.todoArr[getIndex]=gana
  this.snackg.openSnackBar(`The TodoItem with Id ${gana.todoId} Updated Successfully!!`)
  
}


getNewTodo(std:Itodo){
this.todoArr.push(std)
console.log(std);
this.snackg.openSnackBar(`The New Todo With id ${std.todoId} Added successfully!!`)


}

getremoveId(id:Itodo){
  let getindex=this.todoArr.findIndex(n =>n.todoId === id.todoId)
  this.todoArr.splice(getindex,1)
  this.snackg.openSnackBar(`The TodoItem with Id ${id.todoId} Removed Successfully!!`)

}


}
