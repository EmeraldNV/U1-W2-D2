const teacher = {
  name: "Stefano",
  surname: "Miceli",
  age: 35,
  teaching: true,
  hasWebcam: true,
};
// DOT NOTATION accedere proprieta di un oggetto
console.log(teacher.age);
console.table(teacher);

console.log(teacher.age >= 35 ? "vero" : "falso", teacher);

//------

const teacher1 = {
  name: "Stefano",
  surname: "Miceli",
  age: 35,
  teaching: true,
  hasWebcam: true,
  location: {
    zipcode: 33100,
    region: "FVG",
    country: "Italy",
    coordinates: {
      lat: 38.27182,
      lon: 27.84753,
    },
  },
};

console.log("longitudine:", teacher1.location.coordinates.lon);


//SQUARE BRACKETS NOTATION

const propertyToLookFor = "hasWebcam";
console.log("webcam on?", teacher[propertyToLookFor])

const teacher2 = Object.assign({},teacher);
console.log(teacher2);
const teacher3 = teacher1;
console.log(teacher3);

//ARRAY
const prova = ['uno','due','tre'];
prova.unshift('zero');
console.log(prova);

