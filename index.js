// Integer1
let L = 250; 
let m = Math.floor(L / 100);
console.log("integer1. m = " + m);
//done//

// Integer2
let M = 2400;
let t = Math.floor(M / 1000);
console.log("integer2. t = " + t);
//done//

// Integer3
let file = 4096;
let kb = Math.floor(file / 1024);
console.log("integer3. kb = " + kb);
//done//

// Integer4
let A = 15, B = 3;
let joylash = Math.floor(A / B);
console.log("integer4. joylash = " + joylash);
//done//

// Integer5
let A2 = 17, B2 = 3;
let qoldiq = A2 % B2;
console.log("integer5. qoldiq = " + qoldiq);
//done//

// Integer6
let n6 = 47;
let onlik6 = Math.floor(n6 / 10);
let birlik6 = n6 % 10;
console.log("integer6. onlik = " + onlik6 + ", birlik = " + birlik6);
//done//

// Integer7
let n7 = 85;
let yigindi7 = Math.floor(n7 / 10) + (n7 % 10);
console.log("integer7. yigindi = " + yigindi7);
//done//

// Integer8
let n8 = 93;
let otilgan8 = (n8 % 10) * 10 + Math.floor(n8 / 10);
console.log("integer8. otilgan = " + otilgan8);
//done//

// Integer9
let n9 = 385;
let yuz9 = Math.floor(n9 / 100);
console.log("integer9. yuzlar = " + yuz9);
//done//

// Integer10
let n10 = 384;
let birlik10 = n10 % 10;
let onlik10 = Math.floor((n10 % 100) / 10);
console.log("integer10. birlik = " + birlik10 + ", onlik = " + onlik10);
//done//

// Integer11
let n11 = 572;
let yig11 = Math.floor(n11/100) + Math.floor((n11%100)/10) + (n11%10);
console.log("integer11. yigindi = " + yig11);
//done//

// Integer12
let n12 = 123;
let teskari12 = (n12 % 10) * 100 + Math.floor((n12 % 100) / 10) * 10 + Math.floor(n12 / 100);
console.log("integer12. teskari = " + teskari12);
//done//

// Integer13
let n13 = 123;
let chap = Math.floor(n13 / 100);
let qolgan = n13 % 100;
let yangi13 = qolgan * 10 + chap;
console.log("integer13. yangi = " + yangi13);
//done//

// Integer14
let n14 = 123;
let birinchi14 = Math.floor(n14 / 100);
let qolgan14 = n14 % 100;
let yangi14 = qolgan14 * 10 + birinchi14;
console.log("integer14. yangi = " + yangi14);
//done//

// Integer15
let n15 = 123;
let yuz15 = Math.floor(n15 / 100);
let on15 = Math.floor((n15 % 100) / 10);
let bir15 = n15 % 10;
let new15 = on15 * 100 + yuz15 * 10 + bir15;
console.log("integer15. yangi = " + new15);
//done//

// Integer16
let n16 = 123;
let yuz16 = Math.floor(n16 / 100);
let on16 = Math.floor((n16 % 100) / 10);
let bir16 = n16 % 10;
let new16 = yuz16 * 100 + bir16 * 10 + on16;
console.log("integer16. yangi = " + new16);
//done//

// Integer17
let n17 = 1532;
let yuzlar17 = Math.floor((n17 % 1000) / 100);
console.log("integer17. yuzlar = " + yuzlar17);
//done//

// Integer18
let n18 = 7865;
let ming18 = Math.floor(n18 / 1000);
console.log("integer18. minglar = " + ming18);
//done//

// Integer19
let N19 = 3600;
let minut19 = Math.floor(N19 / 60);
console.log("integer19. minut = " + minut19);
//done//

// Integer20
let N20 = 7200;
let soat20 = Math.floor(N20 / 3600);
console.log("integer20. soat = " + soat20);
//done//

// Integer21
let N21 = 3670;
let min21 = Math.floor(N21 / 60);
let sec21 = N21 % 60;
console.log("integer21. minut = " + min21 + ", sekund = " + sec21);
//done//

// Integer22
let N22 = 3700;
let hour22 = Math.floor(N22 / 3600);
let sec22 = N22 % 3600;
console.log("integer22. soat = " + hour22 + ", sekund = " + sec22);
//done//

// Integer23
let N23 = 3665;
let soat23 = Math.floor(N23 / 3600);
let min23 = Math.floor((N23 % 3600) / 60);
let sec23 = N23 % 60;
console.log("integer23. soat = " + soat23 + ", minut = " + min23 + ", sekund = " + sec23);
//done//
