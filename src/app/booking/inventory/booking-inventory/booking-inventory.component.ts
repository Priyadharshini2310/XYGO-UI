import { DataSource, SelectionModel } from '@angular/cdk/collections';
import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatMenuTrigger } from '@angular/material/menu';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { DatatableComponent } from '@swimlane/ngx-datatable';
import { BehaviorSubject, fromEvent, map, merge, Observable } from 'rxjs';
import { DepartmentsService } from 'src/app/core/service/admin/departments.service';
import { UnsubscribeOnDestroyAdapter } from 'src/app/shared/UnsubscribeOnDestroyAdapter';
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import { DatePipe } from '@angular/common';
import { ExportType, MatTableExporterDirective } from 'mat-table-exporter';
import { BookingService } from 'src/app/core/service/Booking/booking.service';


@Component({
  selector: 'app-booking-inventory',
  templateUrl: './booking-inventory.component.html',
  styleUrls: ['./booking-inventory.component.sass']
})
export class BookingInventoryComponent extends UnsubscribeOnDestroyAdapter implements OnInit {

  breadscrums = [
    {
      title: 'Inventory',
      items: [],
      active: 'Booking Inventory ',
    },
  ];

  @ViewChild(DatatableComponent, { static: false }) table: DatatableComponent;
  @ViewChild(MatTableExporterDirective, { static: true }) exporter: MatTableExporterDirective;
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;
  @ViewChild('filter', { static: true }) filter: ElementRef;
  @ViewChild(MatMenuTrigger)
  contextMenu: MatMenuTrigger;
  contextMenuPosition = { x: '0px', y: '0px' };
  displayedColumns: string[] = ['lrNumber','fromLocation','toLocation','paid','topay','fromName','from_phone','toName','to_phone',];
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
    public bookingService: BookingService,
    public datepipe : DatePipe
  ) {
    super()
   }

  ngOnInit(): void {
    this.loadData();
    console.log(this.dataSource)
  }

  refresh() {
    this.loadData();
  }


  exelExport(){
    let currentDateTime =this.datepipe.transform((new Date), 'MM-dd-yyyy h-mm-ss');
    this.exporter.exportTable(ExportType.XLSX, {
      fileName: "XYGO_CustomerDetails_"+currentDateTime,

    });
  }

  pdfExport(){
    let currentDateTime =this.datepipe.transform((new Date), 'MM-dd-yyyy h-mm-ss');
    let data: any = this.data
    const doc = new jsPDF("portrait",'px','a4')
    doc.text("XYGO Customer Details",15,25);
    autoTable(doc, {
      theme:'grid',
      styles: { halign: 'center', fillColor: [78,78,229] },
      bodyStyles: {fillColor: [235,235,238] },
      margin: { top: 40 },
      body: data,
      columns: [
        { header: 'Phone Number', dataKey: 'lrNo' },
        { header: 'Name', dataKey: 'name' },
        { header: 'Discount Amount', dataKey: 'discountAmount' },
      ],
    })
    doc.save( "XYGO_CustomerDetails_"+currentDateTime,)
  }

  public loadData() {

    this.loading= true;

    this.bookingService.getBookingDetails().subscribe((response) => {
      this.data = response.data;
      if (response) {
        this.dataSource = new ExampleDataSource(
          this.data,
          this.paginator,
          this.sort
        );
      }
    });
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
  filterChange = new BehaviorSubject("");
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
            case "id":
              searchStr = data.id.toLowerCase();
              break;
              case "location":
                searchStr = data.location.toLowerCase();
                break;
                case "locationCode":
                  searchStr = data.locationCode.toString().toLowerCase();
                  break;
                  case "address":
                    searchStr = data.address.toLowerCase();
                    break;
                    case "uploadingCharge":
                      searchStr = data.uploadingCharge.toString().toLowerCase();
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
    if (!this._sort.active || this._sort.direction === "") {
      return data;
    }
    return data.sort((a, b) => {
      let propertyA: number | string = "";
      let propertyB: number | string = "";
      switch (this._sort.active) {
        case "id":
          [propertyA, propertyB] = [a.id, b.id];
          break;
          case "location":
            [propertyA, propertyB] = [a.location, b.location];
            break;
            case "locationCode":
              [propertyA, propertyB] = [a.locationCode, b.locationCode];
              break;
              case "address":
                [propertyA, propertyB] = [a.address, b.address];
                break;
                case "uploadingCharge":
                  [propertyA, propertyB] = [a.uploadingCharge, b.uploadingCharge];
                  break;
      }
      const valueA = isNaN(+propertyA) ? propertyA : +propertyA;
      const valueB = isNaN(+propertyB) ? propertyB : +propertyB;
      return (
        (valueA < valueB ? -1 : 1) * (this._sort.direction === "asc" ? 1 : -1)
      );
    });
  }
}

const tableData = [
  {
    "lrNo":"a2878237924",
    "name":"tn",
    "discountAmount":"82",
  },
  {
    "lrNo":"r18782379245",
    "name":"tn5",
    "discountAmount":"415",
  },
  {
    "lrNo":"w3878237924",
    "name":"tn",
    "discountAmount":"73",
  },
  {
    "lrNo":"y2878237924",
    "name":"tn",
    "discountAmount":"22",
  },
  {
    "lrNo":"a2878237924",
    "name":"tn",
    "discountAmount":"22",
  },
  {
    "lrNo":"n2878237924",
    "name":"tn",
    "discountAmount":"82",
  },
  {
    "lrNo":"f18782379245",
    "name":"tn5",
    "discountAmount":"415",
  },
  {
    "lrNo":"n3878237924",
    "name":"tn",
    "discountAmount":"73",
  },
  {
    "lrNo":"j2878237924",
    "name":"tn",
    "discountAmount":"22",
  },
  {
    "lrNo":"f2878237924",
    "name":"tn",
    "discountAmount":"22",
  },
  {
    "lrNo":"d2878237924",
    "name":"tn",
    "discountAmount":"82",
  },
  {
    "lrNo":"j18782379245",
    "name":"tn5",
    "discountAmount":"415",
  },
  {
    "lrNo":"j3878237924",
    "name":"tn",
    "discountAmount":"73",
  },
  {
    "lrNo":"f2878237924",
    "name":"tn",
    "discountAmount":"22",
  },
  {
    "lrNo":"c2878237924",
    "name":"tn",
    "discountAmount":"22",
  },
  {
    "lrNo":"f2878237924",
    "name":"tn",
    "discountAmount":"82",
  },
  {
    "lrNo":"ja878237924y",
    "name":"phy",
    "discountAmount":"pay",
  },
  {
    "lrNo":"n3878237924",
    "name":"tn",
    "discountAmount":"73",
  },
  {
    "lrNo":"f2878237924",
    "name":"tn",
    "discountAmount":"22",
  },
  {
    "lrNo":"l2878237924",
    "name":"tn",
    "discountAmount":"22",
  }
]
