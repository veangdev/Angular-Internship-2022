import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-detail',
  templateUrl: './detail.component.html',
})
export class DetailComponent implements OnInit {
  public studentId!: number;

  constructor( private route: ActivatedRoute, private router: Router) { }
  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      this.studentId = parseInt(params.get('id')!); // get param value
    });
  }

  getPrevuise(){
    let prevuisId = this.studentId-1?this.studentId-1:this.studentId
    this.router.navigate(['/students', prevuisId])
  }

  getNext(){
    let nextId = this.studentId+1 < 6?this.studentId+1:this.studentId
    this.router.navigate(['/students', nextId])
  }

  getToDepartments(){
    let selectedId = this.studentId?this.studentId:null
    this.router.navigate(['../', {id: selectedId}], {relativeTo:this.route})
  }
  showOverview(){
    this.router.navigate(['overviews'],{relativeTo:this.route})
  }
  showContact(){
    this.router.navigate(['contacts'],{relativeTo:this.route})
  }
}
