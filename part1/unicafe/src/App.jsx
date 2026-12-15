import { useState } from 'react'

const StatisticLine = ({stat, text}) => {
  return (
    <tr>
      <td>{text}</td>
      <td>{stat}</td>
    </tr>
  )
}

const Statistics = ({scores}) => {
  const all = scores.good + scores.neutral + scores.bad
  const average = (scores.good - scores.bad) / all
  const positive = (scores.good / all * 100) + ' %'

  if (all === 0) return <p>No feedback given</p>

  return (
    <div>
      <table>
        <tbody>
          <StatisticLine stat={scores.good} text={'good'}/>
          <StatisticLine stat={scores.neutral} text={'neutral'}/>
          <StatisticLine stat={scores.bad} text={'bad'}/>
          <StatisticLine stat={all} text={'all'}/>
          <StatisticLine stat={average} text={'average'}/>
          <StatisticLine stat={positive} text={'positive'}/>
        </tbody>
      </table>
    </div>
  )
}

const Button = ({onClick, text}) => <button onClick={onClick}>{text}</button>

const App = () => {
  const [scores, setScore] = useState({
    good: 0,
    neutral: 0,
    bad: 0
  })
  
  const handleClickGood = () => setScore({ ...scores, good: scores.good + 1})
  const handleClickNeutral = () => setScore({ ...scores, neutral: scores.neutral + 1})
  const handleClickBad = () => setScore({ ...scores, bad: scores.bad + 1})

  return (
    <div>
      <h1>give feedback</h1>
      <Button onClick={handleClickGood} text={'good'}/>
      <Button onClick={handleClickNeutral} text={'neutral'}/>
      <Button onClick={handleClickBad} text={'bad'}/>
      <h1>statistics</h1>
      <Statistics scores={scores}/>
    </div>
  )
}

export default App