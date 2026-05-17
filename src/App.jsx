//excercises 1.6 to 1.11

import { useState } from 'react'

  const Button = (props) => (
    <button onClick={props.onClick}>
      {props.text}
    </button>
  )

  const StatisticLine = (props) => {

    return (
      <tr>
        <td>{props.text}</td>
         <td>{props.value}</td>
      </tr>
    )
    
  }
  
  const Results = (props) => {
      if (props.allFeedback === 0) {
    return (
    <div>
      No results to display
    </div>
    )
   } 

    return (
    <table>
    <tbody>
      <StatisticLine text="Good:" value={props.good} />
    
      <StatisticLine text="Neutral:" value={props.neutral} />
    
      <StatisticLine text="Bad:" value={props.bad} />
    
      <StatisticLine text="Total:" value={props.allFeedback} />
   
      <StatisticLine text="Average:" value={props.allFeedback / 3} />
    
      <StatisticLine text="Percentage Positive:" value={props.good / props.allFeedback * 100 + "%"} />
    </tbody>
    </table>
    )
   }

const App = () => {


  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)
  const [allFeedback, setAllFeedback] = useState(0)
  const [average, setAverage] = useState(0)

  const handleGood = () => {
    setGood(good + 1)
    const updatedGood = good + 1
    setAllFeedback(updatedGood + neutral + bad)
    
  }

  const handleNeutral = () => {
    setNeutral(neutral + 1)
    const updatedNeutral = neutral + 1
    setAllFeedback(good + updatedNeutral + bad)
  }

  const handleBad = () => {
    setBad(bad + 1)
    const updatedBad = bad + 1
    setAllFeedback(good + neutral + updatedBad)
  }


  return (
    <div>
      <h1>Please provide feedback</h1>
      <Button onClick={handleGood} text="Good" />
      <Button onClick={handleNeutral} text="Neutral" />
      <Button onClick={handleBad} text="Bad" />
      <h2>Result</h2>
      <Results
      good={good}
      neutral= {neutral}
      bad= {bad}
      total= {allFeedback}
      average= {allFeedback / 3}
      percentage positive= {good / allFeedback * 100}
      allFeedback={allFeedback} />
    </div>
  )
}

export default App
