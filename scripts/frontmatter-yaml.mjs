// Strict frontmatter parse, the same YAML rules Mintlify's cloud build applies. A lenient regex read let
// `description: "… \$29.90 …"` through on 2026-12-09 ("unknown escape seq"), and the Help Center publish failed
// for four hours. Returns null when the block parses, or the parser's first error line when it does not.
import { parse } from 'yaml';

export function frontmatterYamlError(block) {
  try {
    parse(block, { strict: true, uniqueKeys: true });
    return null;
  } catch (e) {
    return String(e && e.message ? e.message : e).split('\n')[0];
  }
}
