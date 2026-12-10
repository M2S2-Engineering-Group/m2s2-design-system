import { bootstrapApplication } from '@angular/platform-browser';
import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({ selector: 'app-root', standalone: true, changeDetection: ChangeDetectionStrategy.Eager,
 template: '' })
class AppComponent {}

bootstrapApplication(AppComponent);
