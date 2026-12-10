import { Component, input, ChangeDetectionStrategy } from "@angular/core";
import { CardVariant } from "../../../models/card/card.model";

@Component({
  selector: "m2s2-card",
  templateUrl: "./base-card.component.html",
  styleUrls: ["./base-card.component.scss"],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  host: {
    role: "article",
    "[class.featured]": "featured()",
    "[attr.data-variant]": "variant()",
  },
})
export class BaseCardComponent {
  featured = input(false);
  variant = input<CardVariant>("default");
}
