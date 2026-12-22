import type {Language} from './route.ts'

// Names, links and hints. Light enough for every page; the lessons live in courses/.
export const languageInfo = {
  python:{
    name:'Python',brand:'PythonSketch',mascot:'/snake.svg',file:'main.py',
    docs:'https://docs.python.org/3/tutorial/',reference:'https://docs.python.org/3/reference/',referenceName:'Python language reference',
    playground:'',install:'https://www.python.org/downloads/',setup:'1.3',
    example:'print("Hello!")',hints:'Try print, list, or def',searchHelp:'“loop”, “list” or “class”',
  },
  go: {
    name:'Go',brand:'GoSketch', mascot:'/gopher.svg', file:'main.go',
    docs:'https://go.dev/doc/', reference:'https://go.dev/ref/spec', referenceName:'Go specification',
    playground:'https://go.dev/play/', install:'https://go.dev/doc/install', setup:'1.6',
    example:'package main', hints:'Try :=, defer, or pointer', searchHelp:'“loops”, “slice” or “channels”',
  },
  rust: {
    name:'Rust',brand:'RustSketch', mascot:'/crab.svg', file:'main.rs',
    docs:'https://doc.rust-lang.org/book/', reference:'https://doc.rust-lang.org/reference/', referenceName:'Rust Reference',
    playground:'https://play.rust-lang.org/', install:'https://doc.rust-lang.org/book/ch01-01-installation.html', setup:'1.5',
    example:'fn main() {}', hints:'Try mut, &, or ownership', searchHelp:'“borrow”, “vector” or “match”',
  },
  'html-css': {
    name:'HTML & CSS',brand:'WebSketch', mascot:'/octopus.svg', file:'index.html',
    docs:'https://developer.mozilla.org/en-US/docs/Learn_web_development', reference:'https://developer.mozilla.org/en-US/docs/Web/HTML', referenceName:'MDN HTML & CSS reference',
    playground:'', install:'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Installing_software', setup:'1.3',
    example:'<h1>Hello, Web!</h1>', hints:'Try flex, grid, or padding', searchHelp:'“flex”, “grid” or “box model”',
  },
  javascript: {
    name:'JavaScript',brand:'JSSketch', mascot:'/duck.svg', file:'main.js',
    docs:'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide', reference:'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference', referenceName:'MDN JavaScript reference',
    playground:'', install:'https://nodejs.org/en/download', setup:'1.3',
    example:'console.log("Hello, JS!")', hints:'Try const, =>, or async', searchHelp:'“array”, “closure” or “async”',
  },
  typescript: {
    name:'TypeScript',brand:'TSSketch', mascot:'/owl.svg', file:'main.ts',
    docs:'https://www.typescriptlang.org/docs/handbook/intro.html', reference:'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html', referenceName:'TypeScript Handbook',
    playground:'https://www.typescriptlang.org/play', install:'https://nodejs.org/en/download', setup:'1.3',
    example:'const cups: number = 2', hints:'Try interface, union, or keyof', searchHelp:'“union”, “generic” or “interface”',
  },
  csharp: {
    name:'C#',brand:'C#Sketch', mascot:'/fox.svg', file:'Program.cs',
    docs:'https://learn.microsoft.com/en-us/dotnet/csharp/', reference:'https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/', referenceName:'C# language reference',
    playground:'https://godbolt.org/', install:'https://dotnet.microsoft.com/en-us/download', setup:'1.3',
    example:'Console.WriteLine("Hello, C#!");', hints:'Try var, record, or LINQ', searchHelp:'“LINQ”, “record” or “async”',
  },
  cpp: {
    name:'C++',brand:'C++Sketch', mascot:'/wolf.svg', file:'main.cpp',
    docs:'https://en.cppreference.com/w/', reference:'https://en.cppreference.com/w/cpp/language', referenceName:'C++ reference',
    playground:'https://godbolt.org/', install:'https://gcc.gnu.org/', setup:'1.3',
    example:'std::cout << "Hello, C++!\\n";', hints:'Try vector, unique_ptr, or template', searchHelp:'“vector”, “RAII” or “template”',
  },
  zig: {
    name:'Zig',brand:'ZigSketch', mascot:'/iguana.svg', file:'main.zig',
    docs:'https://ziglang.org/documentation/0.14.1/', reference:'https://ziglang.org/documentation/0.14.1/std/', referenceName:'Zig 0.14 documentation',
    playground:'https://godbolt.org/', install:'https://ziglang.org/download/', setup:'1.3',
    example:'std.debug.print("Hello, Zig!\\n", .{});', hints:'Try comptime, defer, or Allocator', searchHelp:'“slice”, “comptime” or “error”',
  },
} satisfies Record<Language, unknown>
