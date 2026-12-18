import Illustration from './Illustration'
import PythonArt from './PythonArt'
import Crab from './Crab'
import WebArt from './WebArt'
import JsArt from './JsArt'
import TsArt from './TsArt'
import CSharpArt from './CSharpArt'
import CppArt from './CppArt'
import ZigArt from './ZigArt'
import type {Language} from './course'
import './portraits.css'

const portraits = {go:Illustration, rust:Crab, python:PythonArt, javascript:JsArt,
  'html-css':WebArt, typescript:TsArt, csharp:CSharpArt, cpp:CppArt, zig:ZigArt}

export function LanguagePortrait({language}:{language:Language}) {
  const Portrait = portraits[language]
  return <Portrait hero/>
}
