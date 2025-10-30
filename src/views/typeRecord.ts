type Car = 'Audi' | 'BMW' | 'MercedesBenz';
type carList = Record<Car, {age: number}>;
const cars: carList = {
    Audi: {age: 18},
    BMW: {age: 18},
    MercedesBenz: {age: 18},
};
