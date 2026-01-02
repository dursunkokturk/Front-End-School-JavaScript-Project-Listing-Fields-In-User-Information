/*

Kullanıcı Bilgilerindeki Alanları Listeleme

Aşağıda bir kullanıcıya ait bilgiler bir object içinde tutulmaktadır.

let user = {
  name: "Ali",
  age: 30,
  role: "admin",
  active: true
};
Object.keys() kullanarak:

    Kullanıcıya ait (key’leri) console'a yazdırınız.

*/

let user = {
  name: "Ali",
  age: 30,
  role: "admin",
  active: true
};

let keys = Object.keys(user);

console.log(`user Object İçindeki Değerler : ${keys}`);