import { Component, OnInit } from "@angular/core";
import { chartOptions } from "src/app/core/models/chartOption";

@Component({
  selector: "app-main-dashboard",
  templateUrl: "./main-dashboard.component.html",
  styleUrls: ["./main-dashboard.component.sass"],
})
export class MainDashboardComponent implements OnInit {
  public summaryBarChartOptions: Partial<chartOptions>;

  public historicalBarChartOptions: Partial<chartOptions>;

  breadscrums = [
    {
      title: "Dashboad",
      items: [],
      active: "Dashboard",
    },
  ];

  chartName="Name"
  hideChart= true

  dashDatas = {
    totalBranch: 22,
    freeService: 0,
    bookingToday: 0,
    bookingThisWeek: 0,
    bookingThisMonth: 0,
    bookingThisYear: 0,
    bookingValueToday: 0,
    bookingValueThisWeek: 0,
    bookingValueThisMonth: 0,
    bookingValueThisYear: 0,
    bookingInventory: 0,
    transitInventory: 0,
    deliveryInventory: 0,
  };

  constructor() {}

  ngOnInit() {
    this.summaryChart();
    this.historicalChart();
  }

  onClickChart(data: string) {
    console.log("Summary: " + data);
    this.summaryChart();
    this.historicalChart();
    this.chartName = data.replace(/([A-Z])/g, ' $1').trim()
    this.hideChart = false;
  }

  tabChange(data:any){
this.summaryChart();
this.historicalChart();
  }

  // onClickSummary(data: string) {
  //   console.log("Summary: " + data);
  //   this.chart();
  //   this.chartName = data.replace(/([A-Z])/g, ' $1').trim()+' Summary'
  //   this.hideChart = false;
  // }

  // onClickHistorical(data: string) {
  //   console.log("Historical: " + data);
  //   this.chart();
  //   this.chartName = data.replace(/([A-Z])/g, ' $1').trim()+' Historical'
  //   this.hideChart = false;
  // }

  toggleSwitch() {
    this.hideChart = true;
  }

  private summaryChart() {
    this.summaryBarChartOptions = {
      series: [
        {
          name: "percent",
          data: [5, 8, 10, 14, 9, 7, 11, 5, 9, 16, 7, 5],
        },
      ],
      chart: {
        height: 320,
        type: "bar",
        toolbar: {
          show: false,
        },
        foreColor: "#9aa0ac",
      },
      plotOptions: {
        bar: {
          dataLabels: {
            position: "top", // top, center, bottom
          },
        },
      },
      dataLabels: {
        enabled: true,
        formatter: function (val) {
          return val + "%";
        },
        offsetY: -20,
        style: {
          fontSize: "12px",
          colors: ["#9aa0ac"],
        },
      },

      xaxis: {
        categories: [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec",
        ],
        position: "bottom",
        labels: {
          offsetY: 0,
        },
        axisBorder: {
          show: false,
        },
        axisTicks: {
          show: false,
        },
        crosshairs: {
          fill: {
            type: "gradient",
            gradient: {
              colorFrom: "#D8E3F0",
              colorTo: "#BED1E6",
              stops: [0, 100],
              opacityFrom: 0.4,
              opacityTo: 0.5,
            },
          },
        },
        tooltip: {
          enabled: true,
          offsetY: -35,
        },
      },
      fill: {
        type: "gradient",
        colors: ["#4F86F8", "#4F86F8"],
        gradient: {
          shade: "light",
          type: "horizontal",
          shadeIntensity: 0.25,
          gradientToColors: undefined,
          inverseColors: true,
          opacityFrom: 1,
          opacityTo: 1,
          stops: [50, 0, 100, 100],
        },
      },
      yaxis: {
        axisBorder: {
          show: false,
        },
        axisTicks: {
          show: false,
        },
        labels: {
          show: false,
          formatter: function (val) {
            return val + "%";
          },
        },
      },
    };


  }

  private historicalChart() {
    this.historicalBarChartOptions = {
      series: [
        {
          name: "percent",
          data: [5, 8, 10, 14, 9, 7, 11, 5, 9, 16, 7, 5],
        },
      ],
      chart: {
        height: 320,
        type: "bar",
        toolbar: {
          show: false,
        },
        foreColor: "#9aa0ac",
      },
      plotOptions: {
        bar: {
          dataLabels: {
            position: "top", // top, center, bottom
          },
        },
      },
      dataLabels: {
        enabled: true,
        formatter: function (val) {
          return val + "%";
        },
        offsetY: -20,
        style: {
          fontSize: "12px",
          colors: ["#9aa0ac"],
        },
      },

      xaxis: {
        categories: [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec",
        ],
        position: "bottom",
        labels: {
          offsetY: 0,
        },
        axisBorder: {
          show: false,
        },
        axisTicks: {
          show: false,
        },
        crosshairs: {
          fill: {
            type: "gradient",
            gradient: {
              colorFrom: "#D8E3F0",
              colorTo: "#BED1E6",
              stops: [0, 100],
              opacityFrom: 0.4,
              opacityTo: 0.5,
            },
          },
        },
        tooltip: {
          enabled: true,
          offsetY: -35,
        },
      },
      fill: {
        type: "gradient",
        colors: ["#23b823", "#23b823"],
        gradient: {
          shade: "light",
          type: "horizontal",
          shadeIntensity: 0.25,
          gradientToColors: undefined,
          inverseColors: true,
          opacityFrom: 1,
          opacityTo: 1,
          stops: [50, 0, 100, 100],
        },
      },
      yaxis: {
        axisBorder: {
          show: false,
        },
        axisTicks: {
          show: false,
        },
        labels: {
          show: false,
          formatter: function (val) {
            return val + "%";
          },
        },
      },
    };
  }
}
