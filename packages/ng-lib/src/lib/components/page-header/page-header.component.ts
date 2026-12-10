import { Component, input, ChangeDetectionStrategy } from "@angular/core";
import { PageHeaderConfig } from "../../models/page-header/page-header.model";

@Component({
  selector: "m2s2-page-header",
  templateUrl: "./page-header.component.html",
  styleUrls: ["./page-header.component.scss"],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
})
export class PageHeaderComponent {
  config = input.required<PageHeaderConfig>();
}
