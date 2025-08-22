import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent} from './app/app.component';
import { ToDoListComponent } from './app/to-do-list/to-do-list.component';

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
bootstrapApplication(ToDoListComponent,appConfig);
