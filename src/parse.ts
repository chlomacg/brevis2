import * as Source from "./source";

export type AST = Expression[];
type ExpressionRef = number; // an index into an AST
type Variable = { name: Name, definedAt: Source.Area };

interface Expression {
    children:  () => ExpressionRef[];
    parent:    () => ExpressionRef;
    definedAt: Source.Area;
};



// given _or-else_ : 
// f(..args)
class FunctionCall implements Expression {
    constructor(f: ExpressionRef, args: ExpressionRef[], definedAt: Source.Area) {
        this.f = f;
        this.args = args;
        this.definedAt = definedAt;
    }

    f: ExpressionRef;
    args: ExpressionRef[];
    definedAt: 
}