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
  selector: 'app-user-delivery-report',
  templateUrl: './user-delivery-report.component.html',
  styleUrls: ['./user-delivery-report.component.sass']
})
  export class UserDeliveryReportComponent  extends UnsubscribeOnDestroyAdapter implements OnInit {

    breadscrums = [
      {
        title: 'Reports',
        items: [],
        active: 'User Delivery Report',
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
      'lrNumber',
      'noItems',
      'ogpl',
      'fromName',
      'fromNumber',
      'toName',
      'toNumber',
      'deliveryBy',
      'deliveryDate',
      'unloadingCharges',
      'doorDeliveryCharges',
      'demurrage',
      'paid',
      'toPay',
      'total',
      'balanceAmount',
      'paymentType',
      'balanceReceived'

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
        fileName: "XYGO_UserDeliveryReport_"+currentDateTime,

      });
    }

    pdfExport(){
      let currentDateTime =this.datepipe.transform((new Date), 'MM-dd-yyyy h-mm-ss');
      let data: any = this.data
      const doc = new jsPDF("portrait",'px','a4')
      doc.text("XYGO User Delivery Report",15,25);
      autoTable(doc, {
        theme:'grid',
        styles: { halign: 'center', fillColor: [78,78,229] },
        bodyStyles: {fillColor: [235,235,238] },
        margin: { top: 40 },
        body: data,
        columns: [
          { header: 'S.No', dataKey: 'sno' },
          { header: 'LR', dataKey: 'lrNumber' },
          { header: 'OGPL', dataKey: 'ogpl' },
          { header: 'From Name', dataKey: 'fromName' },
          { header: 'From Number', dataKey: 'fromNumber' },
          { header: 'To Name', dataKey: 'toName' },
          { header: 'To Number', dataKey: 'toNumber' },
          { header: 'Delivery By', dataKey: 'deliveryBy' },
          { header: 'Delivery Date', dataKey: 'deliveryDate' },
          { header: 'Unloading Charges', dataKey: 'unloadingCharges' },
          { header: 'DoorDelivery Charges', dataKey: 'doorDeliveryCharges' },
          { header: 'Demurrage', dataKey: 'demurrage' },
          { header: 'Paid', dataKey: 'paid' },
          { header: 'ToPay', dataKey: 'toPay' },
          { header: 'BalanceAmount', dataKey: 'balanceAmount' },
          { header: 'Payment Type', dataKey: 'paymentType' },
          { header: 'Balance Received', dataKey: 'balanceReceived' },






        ],
      })
      doc.save( "XYGO_UserDeliveryReport_"+currentDateTime,)
    }

    addNew() {
      let tempDirection;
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
                case "lrNumber":
                  searchStr = data.lrNumber.toLowerCase();
                  break;
                  case "ogpl":
                    searchStr = data.ogpl.toString().toLowerCase();
                    break;
                    case "deliveryBy":
                      searchStr = data.deliveryBy.toLowerCase();
                      break;
                      case "deliveryDate":
                        searchStr = data.deliveryDate.toString().toLowerCase();
                        break;
                        case "fromName":
                          searchStr = data.fromName.toLowerCase();
                          break;
                          case "fromNumber":
                            searchStr = data.fromNumber.toLowerCase();
                            break;
                            case "toName":
                              searchStr = data.toName.toString().toLowerCase();
                              break;
                              case "toNumber":
                                searchStr = data.toNumber.toLowerCase();
                                break;
                                case "noOfItems":
                                  searchStr = data.noOfItems.toString().toLowerCase();
                                  break;

                  case "unloadingCharges":
                    searchStr = data.unloadingCharges.toString().toLowerCase();
                    break;
                    case "doorDeliveryCharges":
                      searchStr = data.doorDeliveryCharges.toLowerCase();
                      break;
                      case "demurrage":
                        searchStr = data.demurrage.toString().toLowerCase();
                        break;
                        case "paid":
                          searchStr = data.paid.toLowerCase();
                          break;
                          case "toPay":
                            searchStr = data.toPay.toLowerCase();
                            break;
                            case "total":
                              searchStr = data.total.toString().toLowerCase();
                              break;
                              case "balanceAmount":
                                searchStr = data.balanceAmount.toLowerCase();
                                break;
                                case "paymentType":
                                  searchStr = data.paymentType.toString().toLowerCase();
                                  break;
                                   case "balanceReceived":
                                  searchStr = data.balanceReceived.toString().toLowerCase();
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
            case 'lrNumber':
            [propertyA, propertyB] = [a.lrNumber, b.lrNumber];
            break;
            case 'ogpl':
              [propertyA, propertyB] = [a.ogpl, b.ogpl];
              break;
              case 'deliveryBy':
                [propertyA, propertyB] = [a.deliveryBy, b.deliveryBy];
                break;
                case 'deliveryDate':
                  [propertyA, propertyB] = [a.deliveryDate, b.deliveryDate];
                  break;
                  case 'fromName':
                    [propertyA, propertyB] = [a.fromName, b.fromName];
                    break;
                    case 'fromNumber':
                      [propertyA, propertyB] = [a.fromNumber, b.fromNumber];
                      break;
                      case 'toName':
                        [propertyA, propertyB] = [a.toName, b.toName];
                        break;
                        case 'toNumber':
                          [propertyA, propertyB] = [a.toNumber, b.toNumber];
                          break;
                          case 'noOfItems':
                            [propertyA, propertyB] = [a.noOfItems, b.noOfItems];
                            break;
                             case 'unloadingCharges':
            [propertyA, propertyB] = [a.unloadingCharges, b.unloadingCharges];
            break;
            case 'doorDeliveryCharges':
              [propertyA, propertyB] = [a.doorDeliveryCharges, b.doorDeliveryCharges];
              break;
              case 'demurrage':
                [propertyA, propertyB] = [a.demurrage, b.demurrage];
                break;
                case 'deliveryDate':
                  [propertyA, propertyB] = [a.deliveryDate, b.deliveryDate];
                  break;
                  case 'paid':
                    [propertyA, propertyB] = [a.paid, b.paid];
                    break;
                    case 'toPay':
                      [propertyA, propertyB] = [a.toPay, b.toPay];
                      break;
                      case 'total':
                        [propertyA, propertyB] = [a.total, b.total];
                        break;
                        case 'balanceAmount':
                          [propertyA, propertyB] = [a.balanceAmount, b.balanceAmount];
                          break;
                          case 'paymentType':
                            [propertyA, propertyB] = [a.paymentType, b.paymentType];
                            break;
                             case 'balanceReceived':
                            [propertyA, propertyB] = [a.balanceReceived, b.balanceReceived];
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
      'lrNumber':"22",
      'noItems':"20",
      'ogpl':"12",
      'fromName':"varun",
      'fromNumber':"105",
      'toName':"prasath",
      'toNumber':"93",
      'deliveryBy':"hari",
      'deliveryDate':"12/10/22",
      'unloadingCharges':"200",
      'doorDeliveryCharges':"100",
      'demurrage':"300",
      'paid':"500",
      'toPay':"1000",
      'total':"1500",
      'balanceAmount':"200",
      'paymentType':"cash",
      'balanceReceived':"200"

    },
    {
      'sno':"2",
      'lrNumber':"44",
      'noItems':"50",
      'ogpl':"19",
      'fromName':"hari",
      'fromNumber':"435",
      'toName':"sri",
      'toNumber':"90",
      'deliveryBy':"raghu",
      'deliveryDate':"02/10/22",
      'unloadingCharges':"230",
      'doorDeliveryCharges':"101",
      'demurrage':"334",
      'paid':"1000",
      'toPay':"600",
      'total':"1600",
      'balanceAmount':"600",
      'paymentType':"paytm",
      'balanceReceived':"150"

    },
  ]
