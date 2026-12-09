const EXTENSIONS = [".ts", ".tsx", ".js", ".mjs", ".cjs", ".json", ".node"];

function hasExplicitExtension(specifier) {
  return EXTENSIONS.some((extension) => specifier.endsWith(extension));
}

export async function resolve(specifier, context, nextResolve) {
  const relative = specifier.startsWith("./") || specifier.startsWith("../");
  if (!relative || hasExplicitExtension(specifier)) {
    return nextResolve(specifier, context);
  }

  return nextResolve(`${specifier}.ts`, context);
}
