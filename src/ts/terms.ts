import {groups as jsGroups} from '../js/terms.ts'

export const groups = {
  'TypeScript types': {
    string: 'Primitive type for text values like "Mint Tea".',
    number: 'Primitive type for integers and decimals like 250 or 3.5.',
    boolean: 'Primitive type allowing only true or false.',
    void: 'Return type for a function that performs work without returning a value.',
    null: 'Type representing an intentional empty value—checked explicitly under strictNullChecks.',
    undefined: 'Type representing a missing or uninitialized value.',
    unknown: 'Safe top type for untrusted inputs—you must narrow it with checks before using it.',
    never: 'Type for impossible states—used to prove a switch handles every union member exhaustively.',
    any: 'Turns off type checking for a value. Prefer unknown or explicit types instead.',
    interface: 'Describes the exact shape of an object: its property names, types and optional fields.',
    type: 'Creates a reusable name (type alias) for unions, object shapes, tuples or function types.',
    readonly: 'Prevents a property or array element from being reassigned after creation.',
    enum: 'Defines a set of named constants for fixed choices.',
    keyof: 'Produces a union of all valid property key names of a given type.',
    typeof: 'In a type position, extracts the TypeScript type of an existing value; at runtime checks its primitive kind.',
    as: 'Type assertion telling TypeScript to treat a value as a narrower type—use carefully.',
    extends: 'Constrains a generic type parameter or inherits properties from another interface or class.',
    implements: 'Checks at compile time that a class fulfills every method and property of an interface.',
    private: 'Restricts a class field or method so only code inside that class can access it.',
    public: 'Marks a class member as accessible from outside the class.',
    Record: 'Utility type Record<K, V> describing an object mapping keys of type K to values of type V.',
    Partial: 'Utility type Partial<T> making every property of T optional—handy for patch updates.',
    Required: 'Utility type Required<T> making every optional property of T mandatory.',
    Pick: 'Utility type Pick<T, K> building a smaller type containing only selected keys from T.',
    Omit: 'Utility type Omit<T, K> building a type with certain keys removed from T.',
    Readonly: 'Utility type Readonly<T> marking all properties of T immutable.',
    Array: 'Generic array type Array<T> (equivalent to T[]).',
    Promise: 'Generic async container Promise<T> that resolves to a value of type T.',
  },
  'Variables & values': jsGroups['Variables & values'],
  'Decisions & loops': jsGroups['Decisions & loops'],
  'Functions & async': jsGroups['Functions & async'],
  'Built-in tools': jsGroups['Built-in tools'],
  Symbols: {
    ...jsGroups.Symbols,
    '|': 'Union type operator—means a value can be one type OR another (for example, "open" | "closed").',
    '&': 'Intersection type operator—combines two object types into one type carrying both sets of fields.',
    '<>': 'Angle brackets pass generic type arguments like Array<string> or box<number>(5).',
    ':': 'Attaches a type annotation to a variable, parameter or return type, or separates object key/value.',
    '?': 'Marks a property or parameter as optional (note?: string), or starts a ternary expression.',
  },
}

export const terms = new Map(Object.values(groups).flatMap(group => Object.entries(group) as [string, string][]))
export const {Symbols: symbols} = groups
export const keywords = groups['TypeScript types']
export const names = groups['Built-in tools']
