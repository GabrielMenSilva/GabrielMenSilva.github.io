import "server-only";

import { existsSync } from "node:fs";
import { join } from "node:path";

import { PROFILE } from "@/content/profile";

/**
 * O currículo só é oferecido quando o PDF existe em public/ no momento do build.
 * O PDF antigo (que falava em busca de estágio) saiu do site; os botões de currículo
 * voltam sozinhos quando o novo for colocado em `PROFILE.resumePath`.
 */
export const HAS_RESUME = existsSync(join(process.cwd(), "public", PROFILE.resumePath));
