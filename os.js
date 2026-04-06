
import os from "node:os";
import ms from "ms";

console.log('-----------------------------------');
console.log('Demostracion de la libreria ms');

console.log('Informacion del sistema operativo')

console.log('Tipo de SO:', os.type())
console.log('Plataforma:', os.platform())
console.log('Arquitectura:', os.arch())
console.log('Memoria libre:', os.freemem())
console.log('Memoria total:', os.totalmem())
console.log('Directorio home:', os.homedir())
console.log('Uptime (segundos):', ms(os.uptime() * 1000, { long: true })) //dependencia de ms para convertir segundos a formato legible
console.log('Cpus:', os.cpus())
console.log('Cantidad de Cpus:', os.cpus().length)
console.log('Memoria libre (MB):', os.freemem() / 1024 / 1024)
console.log('Memoria total (MB):', os.totalmem() / 1024 / 1024)
console.log('-----------------------------------');
