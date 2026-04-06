import { mkdir } from "node:fs/promises";
import { writeFile } from "node:fs/promises";
import {readFile} from "node:fs/promises";
import { basename, extname, join } from "node:path";


if(process.permission.has('fs.read', 'archivo.txt')){
const content = await readFile('./archivo.txt', 'utf-8');
console.log(content);
} else {
    console.log('No tienes permiso para leer el archivo');
    process.exit(1);
}

if(process.permission.has('fs.write', 'output/files/documents')){
const outputDir = join('output', 'files', 'documents'); // join crea una ruta compatible con el sistema operativo basicamente acomoda la ruta dependiendo si es windows o linux
await mkdir(outputDir, { recursive: true }); // recursive: true crea todos los directorios intermedios si no existen


const uppercaseContent = content.toUpperCase()
await writeFile(join(outputDir, 'archivo-touppercase.txt'), uppercaseContent);
console.log('Archivo en mayusculas creado')
} else {
    console.log('No tienes permiso para escribir el archivo');
    process.exit(1);
}

console.log('Extension de un fichero es:', extname(content))  ///informacion del archivo como nombre, extension, ruta
console.log('Nombre del fichero es:', basename(content))


