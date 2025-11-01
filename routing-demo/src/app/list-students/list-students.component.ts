import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute, ParamMap } from '@angular/router';

@Component({
  selector: 'app-list-students',
  templateUrl: './list-students.component.html',
  styles:[`.items li.selected{ background: green }`]
})
export class ListStudentsComponent implements OnInit {
  studentsInfos = [
    {'id':1, 'name': 'Angular'},
    {'id':2, 'name': 'NodeJs'},
    {'id':3, 'name': 'ReactJS'},
    {'id':4, 'name': 'MongDB'},
    {'id':5, 'name': 'Laravel'},
  ]

  selectedId: any;
  constructor(private router: Router, private route:ActivatedRoute) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe((params: ParamMap) => {
      this.selectedId = parseInt(params.get('id')!); // get param value
    });
  }
  onSelect(item: { id: any; }){
    this.router.navigate(['/students', item.id])
  }
  onSelected(item: { id: any; }){
  //  console.log('myresult',item.id === this.selectedId)
  //  console.log('item',item.id)
  //  console.log('sel',this.selectedId)
    return item.id === this.selectedId
  }

}
