import {styleTags, tags} from '@lezer/highlight'
import type {LRParser} from '@lezer/lr'
import {parser} from '@replit/codemirror-lang-csharp'

// The package keeps its token styles on the editor's language object. They are repeated here so
// a lesson can colour C# without the editor; parsers.test.mjs checks they still match.
export default (parser as LRParser).configure({
  props: [styleTags({
    "Keyword ContextualKeyword SimpleType": tags.keyword,
    "NullLiteral BooleanLiteral": tags.bool,
    IntegerLiteral: tags.integer,
    RealLiteral: tags.float,
    'StringLiteral CharacterLiteral InterpolatedRegularString InterpolatedVerbatimString $" @$" $@"': tags.string,
    "LineComment BlockComment": tags.comment,
    ". .. : Astrisk Slash % + - ++ -- Not ~ << & | ^ && || < > <= >= == NotEq = += -= *= SlashEq %= &= |= ^= ? ?? ??= =>": tags.operator,
    PP_Directive: tags.keyword,
    TypeIdentifier: tags.typeName,
    "ArgumentName AttrsNamedArg": tags.variableName,
    ConstName: tags.constant(tags.variableName),
    MethodName: tags.function(tags.variableName),
    ParamName: [tags.emphasis, tags.variableName],
    VarName: tags.variableName,
    "FieldName PropertyName": tags.propertyName,
    "( )": tags.paren,
    "{ }": tags.brace,
    "[ ]": tags.squareBracket,
  })],
})
