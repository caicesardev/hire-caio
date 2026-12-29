import { farewell } from './farewell'
import { hired } from './hired'
import { copies, copy } from './locale'

const CAT = String.raw`
  /\_/\
 ( ■_■ )
  > ^ <
`

function answerWhen(decision: boolean) {
  return () => {
    hired.value = decision
    return farewell(decision)
  }
}

export function greetDevelopers() {
  for (const { devtools } of Object.values(copies)) {
    Object.assign(window, {
      [devtools.hire]: answerWhen(true),
      [devtools.fire]: answerWhen(false),
    })
  }

  const { greeting, hire, fire } = copy.value.devtools
  console.log(`${CAT}\n${greeting}\n\n${hire}()\n${fire}()`)
}
