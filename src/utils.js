import { dirname } from "path";
import { fileURLToPath } from "url";

const filePath = fileURLToPath(import.meta.url);
const __dirname = dirname(filePath);

export default __dirname;