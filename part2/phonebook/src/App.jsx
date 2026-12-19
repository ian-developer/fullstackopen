import { useState, useEffect } from 'react'
import axios from 'axios'

const Filter = ({filter, handleFilter}) => <input value={filter} onChange={handleFilter}/>

const PersonForm = ({
  newName, 
  newNumber,
  handleNameChange,
  handleNumberChange,
  handleSubmit}) => {
  return(
    <form onSubmit={handleSubmit}>
        <div>name: <input value={newName} onChange={handleNameChange}/></div>
        <div>number: <input value={newNumber} onChange={handleNumberChange}/></div>
        <div><button type="submit">add</button></div>
      </form>
  )
}

const Person = ({person}) => <p>{person.name} {person.number}</p>

const Persons = ({personsToShow}) => <div>{personsToShow.map(person => <Person key={person.name} person={person}/>)}</div>

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')

  useEffect(() => {
    axios
      .get('http://localhost:3001/persons')
      .then(response => {
        setPersons(response.data)
      })
  }, [])

  const personsToShow = persons.filter(person => 
    person.name.toLowerCase().includes(filter.toLowerCase())
  )

  const handleNameChange = (event) => {
    setNewName(event.target.value)
  }
  const handleNumberChange = (event) => {
    setNewNumber(event.target.value)
  }
  const handleFilter = (event) => {
    setFilter(event.target.value)
  }
  const handleSubmit = (event) => {
    event.preventDefault()
    const nameObject = { name: newName, number: newNumber}
    const nameExists = persons.some(person => person.name.toLowerCase() === newName.trim().toLowerCase())

      if (nameExists) {
        alert(`${newName.trim()} is already added to your phonebook`)
        setNewName('')
        setNewNumber('')
        return
      }

      setPersons(persons.concat(nameObject))
      setNewName('')
      setNewNumber('')
    }

  return (
    <div>
      <h2>Phonebook</h2>
      <Filter filter={filter} handleFilter={handleFilter}/>
      <h3>Add a new</h3>
      <PersonForm
      newName={newName}
      newNumber={newNumber}
      handleNameChange={handleNameChange}
      handleNumberChange={handleNumberChange}
      handleSubmit={handleSubmit}
      />
      <h2>Numbers</h2>
      <Persons personsToShow={personsToShow}/>
    </div>
  )
}

export default App