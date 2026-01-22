import { DataSource, SelectionModel } from '@angular/cdk/collections';
import { DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatMenuTrigger } from '@angular/material/menu';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { DatatableComponent } from '@swimlane/ngx-datatable';
import { ExportType, MatTableExporterDirective } from 'mat-table-exporter';
import { BehaviorSubject, fromEvent, map, merge, Observable } from 'rxjs';
import { DepartmentsService } from 'src/app/core/service/admin/departments.service';
import { UnsubscribeOnDestroyAdapter } from 'src/app/shared/UnsubscribeOnDestroyAdapter';
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

@Component({
  selector: 'app-ogpl',
  templateUrl: './ogpl.component.html',
  styleUrls: ['./ogpl.component.sass']
})
  export class OgplComponent  extends UnsubscribeOnDestroyAdapter implements OnInit {

    breadscrums = [
      {
        title: 'Reports',
        items: [],
        active: 'OGPL',
      },
    ];


    @ViewChild(DatatableComponent, { static: false }) table: DatatableComponent;
    @ViewChild(MatTableExporterDirective, { static: true }) exporter: MatTableExporterDirective;
    @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
    @ViewChild(MatSort, { static: true }) sort: MatSort;
    @ViewChild('table') tableData!: ElementRef;
    @ViewChild('filter', { static: true }) filter: ElementRef;
    @ViewChild(MatMenuTrigger)
    contextMenu: MatMenuTrigger;
    contextMenuPosition = { x: '0px', y: '0px' };
    displayedColumns = [
      'sno',
      'ogplNumber',
      'lrNumber',
      'from',
      'to',
      'vehicleNo',
      'driver',
      'loadInCharge',
      'preparedBy',
      'payType',
      'freightValue',
      'loadingCharge',
      'fuelCharge',
      'totalPaid',
      'totalToPay'

    ];
    exampleDatabase: DepartmentsService  | null;
    dataSource: ExampleDataSource | null;
    selection = new SelectionModel<any>(true, []);
    rows = [];
    loading= false;
    data = [];
    filteredData = [];
    edit: UntypedFormGroup;
    add: UntypedFormGroup;
    selectedOption: string;
    id: number;



    constructor(
      public httpClient: HttpClient,
      public dialog: MatDialog,
      public departmentService: DepartmentsService,
      public datepipe : DatePipe
    ) {
      super()
     }

    ngOnInit(): void {
      // this.departmentService.getPayType();
      this.loadData();
    }

    refresh() {
      this.loadData();
    }

    exelExport(){
      let currentDateTime =this.datepipe.transform((new Date), 'MM-dd-yyyy h-mm-ss');
      this.exporter.exportTable(ExportType.XLSX, {
        fileName: "XYGO_OGPL_"+currentDateTime,

      });
    }

    pdfExport(){
      let currentDateTime =this.datepipe.transform((new Date), 'MM-dd-yyyy h-mm-ss');
      let data: any = this.data
      const doc = new jsPDF("portrait",'px','a4')
      doc.text("XYGO OGPL",15,25);
      autoTable(doc, {
        theme:'grid',
        styles: { halign: 'center', fillColor: [78,78,229] },
        bodyStyles: {fillColor: [235,235,238] },
        margin: { top: 40 },
        body: data,
        columns: [
       {header:'S.No',dataKey:'sno'},
        {header:'OGPL Number',dataKey:'ogplNumber'},
        {header:'LR Number',dataKey:'lrNumber'},
        {header:'From',dataKey:'from'},
        {header:'To',dataKey:'to'},
        {header:'Vehicle No',dataKey:'vehicleNo'},
        {header:'Driver',dataKey:'driver'},
        {header:'Load InCharge',dataKey:'loadInCharge'},
        {header:'Prepared By',dataKey:'preparedBy'},
        {header:'PayType',dataKey:'payType'},
        {header:'Freight Value',dataKey:'freightValue'},
        {header:'Loading Charge',dataKey:'loadingCharge'},
        {header:'Fuel Charge',dataKey:'fuelCharge'},
        {header:'Total Paid',dataKey:'totalPaid'},
        {header:'Total ToPay',dataKey:'totalToPay'},
        ],
      })
      doc.save( "XYGO_OGPL_"+currentDateTime,)
    }

    addNew() {
      let tempDirection;
      if (localStorage.getItem('isRtl') === 'true') {
        tempDirection = 'rtl';
      } else {
        tempDirection = 'ltr';
      }



    }

    editCall(row) {
      this.id = row.id;
      let tempDirection;
      if (localStorage.getItem('isRtl') === 'true') {
        tempDirection = 'rtl';
      } else {
        tempDirection = 'ltr';
      }


    }
    deleteItem(row: any) {
      this.id = row.id;
      let tempDirection;
      let displayId = row.lrNumber;
      if (localStorage.getItem('isRtl') === 'true') {
        tempDirection = 'rtl';
      } else {
        tempDirection = 'ltr';
      }

    }

    applyFilter(data:Event, column:string){
      console.log(data , column)
      let filterValue = (event.target as HTMLInputElement).value;
      this.dataSource.filter = filterValue.trim().toLowerCase();
      this.dataSource.filterColumn = column;
     }
    public loadData() {

      this.loading= true;

      this.data = tableData;

        this.dataSource = new ExampleDataSource(
          this.data,
          this.paginator,
          this.sort
        );
        // this.dataSource.paginator = this.paginator
        this.subs.sink = fromEvent(this.filter.nativeElement, 'keyup').subscribe(
          () => {
           this.loading=false;

            if (!this.dataSource) {
              return;
            }
            this.dataSource.filter = this.filter.nativeElement.value;
          }
        );

      }

      removeSelectedRows() {
        const totalSelect = this.selection.selected.length;
        this.selection.selected.forEach((item) => {

          this.selection = new SelectionModel<any>(true, []);
        });
        this.loadData();
        this.refreshTable();
      }

      private refreshTable() {
        this.paginator._changePageSize(this.paginator.pageSize);
      }


  }


  export class ExampleDataSource extends DataSource<any> {

    filterChange = new BehaviorSubject('');
    get filter(): string {
      return this.filterChange.value;
    }
    set filter(filter: string) {
      this.filterChange.next(filter);
    }
    filterColumn:string;
    filteredData: any[] = [];
    renderedData: any[] = [];
    constructor(
      public exampleDatabase: any[]= [],
      public paginator: MatPaginator,
      public _sort: MatSort
    ) {
      super();
      // Reset to the first page when the user changes the filter.
      this.filterChange.subscribe(() => (this.paginator.pageIndex = 0));
    }
    /** Connect function called by the table to retrieve one stream containing the data to render. */
    connect(): Observable<any[]> {
      // Listen for any changes in the base data, sorting, filtering, or pagination
      const displayDataChanges = [
        this.exampleDatabase,
        this._sort.sortChange,
        this.filterChange,
        this.paginator.page,
      ];
      return merge(...displayDataChanges).pipe(
        map(() => {
          // Filter data
          this.filteredData = this.exampleDatabase.slice().filter((data: any) => {
            let searchStr = data.lrNumber.toLowerCase();
            switch(this.filterColumn){
              case "sno":
                searchStr = data.sno.toLowerCase();
                break;
                case "ogplNumber":
                  searchStr = data.ogplNumber.toString().toLowerCase();
                  break;
                case "lrNumber":
                  searchStr = data.lrNumber.toLowerCase();
                  break;
                  case "from":
                    searchStr = data.from.toString().toLowerCase();
                    break;
                    case "to":
                      searchStr = data.to.toLowerCase();
                      break;
                      case "vehicleNo":
                        searchStr = data.vehicleNo.toString().toLowerCase();
                        break;
                        case "driver":
                          searchStr = data.driver.toLowerCase();
                          break;
                          case "loadInCharge":
                            searchStr = data.loadInCharge.toLowerCase();
                            break;
                            case "preparedBy":
                              searchStr = data.preparedBy.toString().toLowerCase();
                              break;
                              case "payType":
                                searchStr = data.payType.toLowerCase();
                                break;
                                case "freightValue":
                                  searchStr = data.freightValue.toString().toLowerCase();
                                  break;
                                  case "loadingCharge":
                                    searchStr = data.loadingCharge.toLowerCase();
                                    break;
                                    case "fuelCharge":
                                      searchStr = data.fuelCharge.toString().toLowerCase();
                                      break;
                                      case "totalPaid":
                                        searchStr = data.totalPaid.toLowerCase();
                                        break;
                                        case "totalToPay":
                                          searchStr = data.totalToPay.toString().toLowerCase();
                                          break;
            }
            return searchStr.indexOf(this.filter.toLowerCase()) !== -1;
          });
          // Sort filtered data
          const sortedData = this.sortData(this.filteredData.slice());
          // Grab the page's slice of the filtered sorted data.
          const startIndex = this.paginator.pageIndex * this.paginator.pageSize;
          this.renderedData = sortedData.splice(
            startIndex,
            this.paginator.pageSize
          );
          return this.renderedData;
        })
      );
    }
    disconnect() {}
    /** Returns a sorted copy of the database data. */
    sortData(data: any[]): any[] {
      if (!this._sort.active || this._sort.direction === '') {
        return data;
      }
      return data.sort((a, b) => {
        let propertyA: number | string = '';
        let propertyB: number | string = '';
        switch (this._sort.active) {

          case 'sno':
            [propertyA, propertyB] = [a.sno, b.sno];
            break;
            case 'ogplNumber':
            [propertyA, propertyB] = [a.ogplNumber, b.ogplNumber];
            break;
            case 'lrNumber':
            [propertyA, propertyB] = [a.lrNumber, b.lrNumber];
            break;
            case 'from':
              [propertyA, propertyB] = [a.from, b.from];
              break;
              case 'to':
                [propertyA, propertyB] = [a.to, b.to];
                break;
                case 'vehicleNo':
                  [propertyA, propertyB] = [a.vehicleNo, b.vehicleNo];
                  break;
                  case 'driver':
                    [propertyA, propertyB] = [a.driver, b.driver];
                    break;
                    case 'loadingCharge':
                      [propertyA, propertyB] = [a.loadingCharge, b.loadingCharge];
                      break;
                      case 'preparedBy':
                        [propertyA, propertyB] = [a.preparedBy, b.preparedBy];
                        break;
                        case 'payType':
                          [propertyA, propertyB] = [a.payType, b.payType];
                          break;
                          case 'freightValue':
                            [propertyA, propertyB] = [a.freightValue, b.freightValue];
                            break;
                            case 'loadingCharge':
                              [propertyA, propertyB] = [a.loadingCharge, b.loadingCharge];
                              break;
                              case 'fuelCharge':
                                [propertyA, propertyB] = [a.fuelCharge, b.fuelCharge];
                                break;
                                case 'totalPaid':
                                  [propertyA, propertyB] = [a.totalPaid, b.totalPaid];
                                  break;
                                  case 'totalToPay':
                                    [propertyA, propertyB] = [a.totalToPay, b.totalToPay];
                                    break;
        }
        const valueA = isNaN(+propertyA) ? propertyA : +propertyA;
        const valueB = isNaN(+propertyB) ? propertyB : +propertyB;
        return (
          (valueA < valueB ? -1 : 1) * (this._sort.direction === 'asc' ? 1 : -1)
        );
      });
    }
  }

  const tableData = [
    {
      'sno':"1",
      'ogplNumber':"22",
      'lrNumber':"333",
      'from':"sathy",
      'to':"erode",
      'vehicleNo':"1023",
      'driver':"basic",
      'loadInCharge':"200",
      'preparedBy':"kct",
      'payType':"cash",
      'freightValue':"200",
      'loadingCharge':"400",
      'fuelCharge':"100",
      'totalPaid':"500",
      'totalToPay':"200"
    },
    {
      'sno':"2",
      'ogplNumber':"32",
      'lrNumber':"444",
      'from':"gopi",
      'to':"trichy",
      'vehicleNo':"1243",
      'driver':"formal",
      'loadInCharge':"600",
      'preparedBy':"smt",
      'payType':"paytm",
      'freightValue':"300",
      'loadingCharge':"500",
      'fuelCharge':"300",
      'totalPaid':"300",
      'totalToPay':"500"
    },

  ]
