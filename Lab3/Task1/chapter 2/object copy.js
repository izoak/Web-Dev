let user = {
  name: "John",
  age: 30
};

let clone = {}; // новый пустой объект

// давайте скопируем все свойства user в него
for (let key in user) {
  clone[key] = user[key];
}

// теперь clone это полностью независимый объект с тем же содержимым
clone.name = "Pete"; // изменим в нём данные

alert( user.name ); // все ещё John в первоначальном объекте

//

let user2 = { name: "John" };

let permissions1 = { canView: true };
let permissions2 = { canEdit: true };

// копируем все свойства из permissions1 и permissions2 в user
Object.assign(user2, permissions1, permissions2);

// теперь user2 = { name: "John", canView: true, canEdit: true }

//

let user3 = {
  name: "John",
  age: 30
};

let clone = Object.assign({}, user3); // теперь clone это полностью независимый объект с тем же содержимым

// 

let user4 = {
  name: "John",
  sizes: {
    height: 182,
    width: 50
  }
};

let clone2 = Object.assign({}, user);

alert( user4.sizes === clone2.sizes ); // true, тот же объект

// user и clone обладают общим свойством sizes
user4.sizes.width++;       // изменяем свойства в первом объекте
alert(clone2.sizes.width); // 51, видим результат в другом