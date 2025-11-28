const year = new Date().getFullYear();

const katalogas = [
  {
    pavadinimas: "IT",
    knygos: [
      {ISBN:"IT-155848",leidimoMetai:year,pavadinimas:"Programavimas",puslapiuSkaicius:200,kiekis:5,kaina:20},
      {ISBN:"IT-248495",leidimoMetai:2020,pavadinimas:"JS",puslapiuSkaicius:150,kiekis:3,kaina:15},
      {ISBN:"IT-347855",leidimoMetai:2019,pavadinimas:"HTML",puslapiuSkaicius:180,kiekis:2,kaina:18},
      {ISBN:"IT-414558",leidimoMetai:2018,pavadinimas:"CSS",puslapiuSkaicius:160,kiekis:4,kaina:17},
      {ISBN:"IT-111115",leidimoMetai:2017,pavadinimas:"Python",puslapiuSkaicius:220,kiekis:6,kaina:22}
    ]
  },
  {
    pavadinimas: "Fantastika",
    knygos: [
      {ISBN:"F-478961",leidimoMetai:year,pavadinimas:"Zvaigzdes",puslapiuSkaicius:300,kiekis:5,kaina:25},
      {ISBN:"F-145782",leidimoMetai:2021,pavadinimas:"Kosmosas",puslapiuSkaicius:280,kiekis:3,kaina:20},
      {ISBN:"F-112583",leidimoMetai:2018,pavadinimas:"Ateiviai",puslapiuSkaicius:260,kiekis:7,kaina:18},
      {ISBN:"F-112334",leidimoMetai:2017,pavadinimas:"Kariai",puslapiuSkaicius:240,kiekis:2,kaina:17},
      {ISBN:"F-778965",leidimoMetai:2016,pavadinimas:"Planeta",puslapiuSkaicius:310,kiekis:4,kaina:26}
    ]
  },
  {
    pavadinimas: "Romanai",
    knygos: [
      {ISBN:"R-778961",leidimoMetai:year,pavadinimas:"Meile",puslapiuSkaicius:200,kiekis:8,kaina:12},
      {ISBN:"R-488542",leidimoMetai:2019,pavadinimas:"Gyvenimas",puslapiuSkaicius:210,kiekis:5,kaina:14},
      {ISBN:"R-123443",leidimoMetai:2020,pavadinimas:"Likimas",puslapiuSkaicius:230,kiekis:6,kaina:16},
      {ISBN:"R-789634",leidimoMetai:2018,pavadinimas:"Svajone",puslapiuSkaicius:190,kiekis:3,kaina:13},
      {ISBN:"R-136975",leidimoMetai:2017,pavadinimas:"Seselis",puslapiuSkaicius:250,kiekis:2,kaina:17}
    ]
  }
];

katalogas.forEach(k => {
  console.log("Kategorija:", k.pavadinimas);
  k.knygos.forEach(x => {
    console.log(" ISBN:", x.ISBN);
    console.log(" Leidimo metai:", x.leidimoMetai, x.leidimoMetai===year?"(knyga nauja)":"");
    console.log(' Pavadinimas: "'+x.pavadinimas+'"');
    console.log(" Puslapiu skaicius:", x.puslapiuSkaicius);
    console.log(" Kiekis:", x.kiekis);
    console.log(" Kaina:", x.kaina, "EUR");
    console.log("------------------------------");
  });
});
