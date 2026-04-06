import {join} from 'node:path';
import {readdir, stat} from 'node:fs/promises';


//recuperar la carpeta a listar

const dir = process.argv[2] ?? '.';


// formateo simple de los tamaños
const formatSize = (size) => {
    if(size < 1024) return `${size} B`;
    if(size < 1024 * 1024) return `${(size / 1024).toFixed(2)} KB`;
    return `${(size / (1024 * 1024)).toFixed(2)} MB`;
}

// Leeer nombres sin info de las carpetas
const files = await readdir(dir)


// recuperar la info de cada file
const entries = await Promise.all(
    files.map(async (name) => {
        const fullPath = join(dir, name)
        const info = await stat(fullPath)
        return {
            name,
            isDirectory: info.isDirectory(),
            size: formatSize(info.size),
            modified: info.mtimeMs,
        }
    })
)

for (const entry of entries) {
    console.log(
        entry.isDirectory ? '📁' : '📄',
        entry.name.padEnd(20, ' '),
        entry.size.padEnd(10, ' '),
        new Date(entry.modified).toLocaleDateString(),
    )
}