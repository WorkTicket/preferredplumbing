/** Collect classes created by local interaction code, not classes merely queried.
 * Unsupported dynamic class creation fails the build rather than risking CSS loss.
 */
import ts from "typescript";
export function runtimeSelectorClasses(sources) {
  const names = new Set();
  const add = (s) =>
    s
      .split(/\s+/)
      .filter(Boolean)
      .forEach((x) => names.add(x));
  const literal = (node) =>
    node &&
    (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node))
      ? node.text
      : null;
  for (const { path, source } of sources) {
    const ast = ts.createSourceFile(
      path,
      source,
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.JS,
    );
    function fail(node) {
      throw Error(
        `Unregistered runtime class mutation in ${path}:${ast.getLineAndCharacterOfPosition(node.getStart()).line + 1}: ${node.getText()}`,
      );
    }
    function visit(node) {
      if (
        ts.isBinaryExpression(node) &&
        node.operatorToken.kind === ts.SyntaxKind.EqualsToken &&
        ts.isPropertyAccessExpression(node.left)
      ) {
        const prop = node.left.name.text;
        if (prop === "className") {
          const value = literal(node.right);
          if (value !== null) add(value);
          else if (node.right.getText() !== "originalClasses.get(c)")
            fail(node);
        }
        if (prop === "innerHTML" || prop === "outerHTML") {
          const markup = literal(node.right);
          if (markup === null) fail(node);
          else
            for (const m of markup.matchAll(/\bclass=(?:"([^"]*)"|'([^']*)')/g))
              add(m[1] || m[2] || "");
        }
      }
      if (
        ts.isCallExpression(node) &&
        ts.isPropertyAccessExpression(node.expression)
      ) {
        const method = node.expression.name.text,
          obj = node.expression.expression;
        if (
          ts.isPropertyAccessExpression(obj) &&
          obj.name.text === "classList" &&
          ["add", "toggle", "replace"].includes(method)
        ) {
          for (const arg of node.arguments.slice(
            0,
            method === "toggle" ? 1 : method === "replace" ? 2 : undefined,
          )) {
            const val = literal(arg);
            if (val === null) fail(node);
            else add(val);
          }
        }
        if (
          method === "setAttribute" &&
          literal(node.arguments[0]) === "class"
        ) {
          const val = literal(node.arguments[1]);
          if (val === null) fail(node);
          else add(val);
        }
        if (method === "insertAdjacentHTML") {
          const val = literal(node.arguments[1]);
          if (val === null) fail(node);
          else
            for (const m of val.matchAll(/\bclass=(?:"([^"]*)"|'([^']*)')/g))
              add(m[1] || m[2] || "");
        }
      }
      ts.forEachChild(node, visit);
    }
    visit(ast);
  }
  return names;
}
