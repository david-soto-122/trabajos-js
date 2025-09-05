// Ejercicio 2: Inmutabilidad de `const`

// 1. Declara la constante `PI`
const PI=3.14

// 2. Intenta reasignar `PI` (esto debería causar un error)



//PI=3.14159

// 3. Declara un objeto `circle`
const circle={
  radio:10
}

// 4. Modifica la propiedad `radius` de `circle`
circle.radio=15
// const circle={radio:15}   ta mal
// ¿Qué valor esperas para `radius`?
console.log(circle)//15