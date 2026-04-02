import {Component} from '@angular/core';

@Component({
  selector: 'app-user',
  template: `Username: {{username}}`,
  })
export class User {
  username = 'youngTech';
}

@Component({
  selector: 'app-root',
  template: ` @for (os of OperatingSystems; track os.id) {
  {{os.name}}
  }
`,
  imports: [User],
})
export class App {
  isLoggedIn = true;
  username = 'youngTech';
  OperatingSystems = [
    { id: 'win', name: 'Windows' },
    { id: 'mac', name: 'macOS' },
    { id: 'lin', name: 'Linux' },
  ];
}