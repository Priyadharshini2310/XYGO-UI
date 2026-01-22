import { Component, OnInit } from "@angular/core";
import { UntypedFormBuilder, Validators, FormGroup } from "@angular/forms";
import { Router } from "@angular/router";
import { number } from "echarts";
import { OrganizationService } from "src/app/core/service/organization/organization.service";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";

@Component({
  selector: "app-add-organization",
  templateUrl: "./organization.component.html",
  styleUrls: ["./organization.component.sass"],
})
export class OrganizationComponent implements OnInit {
  loading = false;
  Org: FormGroup;
  Orgform2: FormGroup;
  OrgId: number;
  OrgDetails: any;
  OrgAddress: any;
  addressType: string;
  hideForm = true;
  gstHide = true;
  tinHide = true;
  nroHide = true;
  error = "Pleace enter the Registeration method.";

  agree = false;
  Regmethod: string;
  radioChecked: string;
  seactions: string[] = ["GST", "TIN", "Non Registred Org"];

  breadscrums = [
    {
      title: "Organization",
      items: [],
      active: "Organization",
    },
  ];

  pincode: any;
  pincodeId: number;
  country: {
    name: any;
  };
  state: {
    state: any;
  };
  district: {
    districtName: any;
  };

  countryspinner: boolean = true;

  getCountryid: any;

  constructor(
    private fb: UntypedFormBuilder,
    public orgService: OrganizationService,
    private router: Router
  ) {
    this.OrgId = this.orgService.currentUserValue.orgId.id;
  }

  ngOnInit(): void {
    this.getOrgData();

    this.orgService.getCountry().subscribe((response) => {
      this.country = response.data;
      this.countryspinner = false;
      console.log(this.country);
    });

    this.Org = this.fb.group({
      id: [],
      orgName: ["", [Validators.required]],
      registrationMethod: ["", [Validators.required]],
      gstNumber: [""],
      tinNumber: [""],
      aadharNumber: [""],
      contactNumber: ["", [Validators.required]],
      panNumber: ["", [Validators.required]],
      logo: [""],
      registerMobileNumber: ["", [Validators.required]],
      registerEmailId: [
        "",
        [Validators.required, Validators.email, Validators.minLength(5)],
      ],
      verify: [true],
    });
    this.Orgform2 = this.fb.group({
      id: [],
      street: ["", [Validators.required]],
      area: ["", [Validators.required]],
      district: ["", [Validators.required]],
      stateName: ["", [Validators.required]],
      country: ["", [Validators.required]],
      pincode: ["", [Validators.required]],
      termcondition: [false, [Validators.requiredTrue]],
    });
  }

  getOrgData() {
    this.loading = true;
    this.orgService
      .getOrganizationbyId(this.OrgId)
      .subscribe((Response: any) => {
        this.loading = false;
        let details = Response.data;
        this.OrgDetails = details;
        console.log(details);
        if (details) {
          if (details.verify === true) {
            this.router.navigate(["/admin/organization/organization-Profile"]);
          } else {
            this.hideForm = false;
          }
          this.orgDataSetup(details);
        } else {
          console.log("error");
        }
      });
    this.orgService.getAddressbyId(this.OrgId).subscribe((Response: any) => {
      if (Response.isSuccess === false) {
        let details = Response.data[0];
        this.OrgAddress = details;
        console.log(details);
      }
    });
  }

  orgDataSetup(data: any) {
    this.Org.controls["id"].setValue(data.id);
    this.Org.controls["orgName"].setValue(data.orgName);
    this.Org.controls["registrationMethod"].setValue(data.registrationMethod);
    this.handleChange(data.registrationMethod);
    this.Org.controls["gstNumber"].setValue(data.gstNumber);
    this.Org.controls["tinNumber"].setValue(data.tinNumber);
    this.Org.controls["aadharNumber"].setValue(data.aadharNumber);
    this.Org.controls["panNumber"].setValue(data.panNumber);
    this.Org.controls["contactNumber"].setValue(data.contactNumber);
    this.Org.controls["registerMobileNumber"].setValue(
      data.registerMobileNumber
    );
    this.Org.controls["registerEmailId"].setValue(data.registerEmailId);
    this.Org.controls["logo"].setValue(data.logo);
  }

  handleChange(event) {
    const RegitermethodValue = event.replaceAll(" ", "");
    this.Regmethod = RegitermethodValue;
    const gstNumberControl = this.Org.get("gstNumber");
    const tinNumberControl = this.Org.get("tinNumber");
    const aadharNumberControl = this.Org.get("aadharNumber");
    if (this.Regmethod === "GST") {
      this.gstHide = false;
      gstNumberControl.setValidators([Validators.required]);
      this.tinHide = true;
      tinNumberControl.setValidators(null);
      this.Org.controls["tinNumber"].setValue("");
      this.nroHide = true;
      aadharNumberControl.setValidators(null);
      this.Org.controls["aadharNumber"].setValue("");
      this.error = "";
      this.radioChecked = "GST";
    } else if (this.Regmethod === "TIN") {
      this.gstHide = true;
      gstNumberControl.setValidators(null);
      this.Org.controls["gstNumber"].setValue("");
      this.tinHide = false;
      tinNumberControl.setValidators([Validators.required]);
      this.nroHide = true;
      aadharNumberControl.setValidators(null);
      this.Org.controls["aadharNumber"].setValue("");
      this.error = "";
      this.radioChecked = "TIN";
    } else if (this.Regmethod === "NonRegistredOrg") {
      this.gstHide = true;
      gstNumberControl.setValidators(null);
      this.Org.controls["gstNumber"].setValue("");
      this.tinHide = true;
      tinNumberControl.setValidators(null);
      this.Org.controls["tinNumber"].setValue("");
      this.nroHide = false;
      aadharNumberControl.setValidators([Validators.required]);
      this.error = "";
      this.radioChecked = "NonRegistredOrg";
    } else {
      this.error = "Pleace enter the Registeration method.";
    }

    this.Org.controls["registrationMethod"].setValue(RegitermethodValue);
  }

  onRegister() {
    console.log("value2", this.Orgform2.value);
    this.addressType = "premenent";
    let addressDetails = {
      addressType: "permanent",
      doorNo: this.Orgform2.value.street,
      locality: this.Orgform2.value.area,
      pinCode: {
        id: this.pincodeId,
      },
      orgId: {
        id: this.OrgDetails.id,
      },
    };

    this.orgService
      .addOrganization(this.Org.value, addressDetails)
      .subscribe((data) => {
        if(data.isSuccess === true){
          this.router.navigate(["/admin/organization/organization-Profile"]);
        }
        console.log(data);
      });
  }

  onSelectCountry(country) {
    this.orgService.getState(country).subscribe((response) => {
      this.state = response.data;
      this.Orgform2.controls["pincode"].setValue("");
      this.Orgform2.controls["district"].setValue("");
      this.Orgform2.controls["stateName"].setValue("");

      this.district = null;
      this.pincode = null;
    });
  }
  onSelectState(state) {
    this.orgService.getDistrict(state).subscribe((respo) => {
      this.district = respo.data;
      this.Orgform2.controls["pincode"].setValue("");
      this.Orgform2.controls["district"].setValue("");
      this.pincode = null;
      this.countryspinner = false;
    });
  }
  onSelectDistrict(district) {
    this.orgService.getpincode(district).subscribe((respon) => {
      this.pincode = respon.data;
      this.Orgform2.controls["pincode"].setValue("");

      this.countryspinner = false;
    });
  }

  onSelectPincode(pincode) {
    this.pincodeId = pincode.id;
  }
}
