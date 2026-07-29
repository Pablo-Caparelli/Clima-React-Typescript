export const formatTemperature = (temperature: number): number => {
  const kelvin = 273.15;
  return parseInt((temperature - kelvin).toString());
};

//parseInt es para redondear la temperatura
//y que aparezca un entero
