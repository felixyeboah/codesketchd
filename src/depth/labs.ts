// An error example is intentional. It is always followed by a working repair.
export type Example={code:string,output?:string,diagnostic?:string}
const rs=(body:string)=>'fn main() {\n    '+body.split('\n').join('\n    ')+'\n}'
const go=(body:string)=>'package main\n\nimport "fmt"\n\nfunc main() {\n\t'+body.split('\n').join('\n\t')+'\n}'

export const labs = {
 rust: {
  typeError:{code:rs('let queue = Vec::new();\nprintln!("{}", queue.len());'),diagnostic:'E0282'},
  typeFixed:{code:rs('let mut queue = Vec::new();\nlet song = String::from("Oasis");\nqueue.push(song);\nprintln!("{queue:?}");'),output:'["Oasis"]'},
  reserve:{code:rs('let mut beats: Vec<i32> = Vec::with_capacity(3);\nfor n in 1..=7 {\n    beats.push(n);\n    println!("used {} / {}", beats.len(), beats.capacity());\n}'),output:undefined},
  lookup:{code:rs('let queue = vec!["Sky", "Sun"];\nfor i in [0, 2] {\n    match queue.get(i) {\n        Some(song) => println!("Play {song}"),\n        None => println!("End of queue"),\n    }\n}'),output:'Play Sky\nEnd of queue'},
  borrowError:{code:rs('let mut v = vec![10, 20];\nlet first = &v[0];\nv.push(30);\nprintln!("{first}");'),diagnostic:'E0502'},
  borrowFixed:{code:rs('let mut v = vec![10, 20];\nlet first = v[0];\nv.push(30);\nprintln!("{first} and {v:?}");'),output:'10 and [10, 20, 30]'},
  loops:{code:rs('let mut beats = vec![2, 3, 5];\nfor n in &beats {\n    println!("Heard {n}");\n}\nfor n in &mut beats {\n    *n *= 2;\n}\nfor n in beats {\n    println!("Played {n}");\n}'),output:'Heard 2\nHeard 3\nHeard 5\nPlayed 4\nPlayed 6\nPlayed 10'},
  shift:{code:rs('let mut queue = vec![40, 10, 30];\nqueue.sort();\nlet gone = queue.remove(1);\nqueue.insert(0, 5);\nprintln!("Skipped {gone}, left {queue:?}");\nprintln!("{}", queue.contains(&40));'),output:'Skipped 30, left [5, 10, 40]\ntrue'},
 },
 go: {
  reserve:{code:go('beats := make([]int, 0, 3)\nfor n := 1; n <= 7; n++ {\n\tbeats = append(beats, n)\n\tfmt.Println("used", len(beats), "/", cap(beats))\n}'),output:undefined},
  lookup:{code:go('queue := []string{"Sky", "Sun"}\nfor _, i := range []int{0, 2} {\n\tif i < 0 || i >= len(queue) {\n\t\tfmt.Println("End of queue")\n\t\tcontinue\n\t}\n\tfmt.Println("Play", queue[i])\n}'),output:'Play Sky\nEnd of queue'},
  overlap:{code:go('tracks := []int{10, 20, 30}\npreview := tracks[:2]\npreview = append(preview, 90)\nfmt.Println("preview", preview)\nfmt.Println("tracks", tracks)'),output:'preview [10 20 90]\ntracks [10 20 90]'},
  limit:{code:go('tracks := []int{10, 20, 30}\npreview := tracks[:2:2]\npreview = append(preview, 90)\nfmt.Println("preview", preview)\nfmt.Println("tracks", tracks)'),output:'preview [10 20 90]\ntracks [10 20 30]'},
  shift:{code:go('queue := []int{10, 20, 30, 40}\ni := 1\nskipped := queue[i]\ncopy(queue[i:], queue[i+1:])\nfmt.Println(queue)\nqueue = queue[:len(queue)-1]\nfmt.Println("Skipped", skipped, "left", queue)'),output:'[10 30 40 40]\nSkipped 20 left [10 30 40]'},
 }
} satisfies Record<string, Record<string,Example>>
