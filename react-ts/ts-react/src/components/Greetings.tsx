interface GreetingsProps{
    name:string;
    age?:number
}

const Greetings = ({name, age}: GreetingsProps) => {
  return (
    <h1>
      Hello {name}, {age ? `age,${age}` : ''}
    </h1>
  )
}

export default Greetings
