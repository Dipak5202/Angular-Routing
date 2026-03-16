import { Component } from '@angular/core';
import { InfoComponent } from "../info/info.component";
import { PaymentInfoComponent } from "../payment-info/payment-info.component";
import { UserProfileComponent } from "../user-profile/user-profile.component";
import { RouterLink, RouterOutlet } from "@angular/router";

@Component({
  selector: 'app-setting',
  imports: [RouterOutlet,RouterLink],
  templateUrl: './setting.component.html',
  styleUrl: './setting.component.css'
})
export class SettingComponent {

}
