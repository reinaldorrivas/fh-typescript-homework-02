const sumar = (a: number, b: number): number => a + b;

const contar = (heroes: string[]): number => heroes.length;

const llamarBatman = (llamar: boolean = false): void => {
  if (llamar) {
    console.log("¡Batiseñal activada!");
  }
};

const unirheroes = (...personas: string[]): string => personas.join(", ");

const noHaceNada = (
  numero: number,
  texto: string,
  booleano: boolean,
  arreglo: string[],
): void => {
  console.log(numero, texto, booleano, arreglo);
};

let noHaceNadaTampoco: (
  numero: number,
  texto: string,
  booleano: boolean,
  arreglo: string[],
) => void;

// Crear el tipo de funcion que acepte la funcion "noHaceNada"

export const homework = (): void => {
  const superHeroes: string[] = ["Flash", "Arrow", "Superman", "Linterna Verde"];
  const [flash, arrow, superman, linternaVerde] = superHeroes;

  console.log("Sumar:", sumar(1, 2));
  console.log("Contar super héroes:", contar(superHeroes));
  llamarBatman(true);
  console.log(
    "Unir héroes:",
    unirheroes(flash, arrow, superman, linternaVerde),
  );

  noHaceNadaTampoco = noHaceNada;
  console.log("noHaceNadaTampoco:", noHaceNadaTampoco);
};
