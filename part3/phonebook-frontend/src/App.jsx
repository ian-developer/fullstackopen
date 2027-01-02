import { useState, useEffect } from 'react'
import personsService from './services/persons'
import Persons from './components/Persons'
import PersonForm from './components/PersonsForm'
import Filter from './components/Filter'
import Notification from './components/Notification'

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')
  const [successMessage, setSuccessMessage] = useState(null)
  const [errorMessage, setErrorMessage] = useState(null)

  useEffect(() => {
      personsService
      .getAll()
      .then(initalPersons => {
        setPersons(initalPersons)
      })
  }, [])

  const personsToShow = persons.filter(person => 
    person.name.toLowerCase().includes(filter.toLowerCase())
  )

  const handleNameChange = (event) => setNewName(event.target.value)
  const handleNumberChange = (event) => setNewNumber(event.target.value)
  const handleFilter = (event) => setFilter(event.target.value)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!newName.trim() || !newNumber.trim()) return
    const personObject = {
      name: newName.trim(),
      number: newNumber.trim()
    }
    const existingPerson = persons.find(p => p.name.toLowerCase() === newName.trim().toLowerCase())

    if (existingPerson) {
      if (!window.confirm(`${newName} is already added to the phonebook, replace the old number with a new one?`)) return
      const updatedPerson = {...existingPerson, number: newNumber.trim()}
      personsService
        .update(existingPerson.id, updatedPerson)
        .then(returnedPerson => {
          setPersons(persons.map(p => (p.id !== existingPerson.id ? p : returnedPerson)))
          setNewName('')
          setNewNumber('')
          setSuccessMessage(`Changed ${existingPerson.name}'s number to ${updatedPerson.number}`)
          setTimeout(() => {
          setSuccessMessage(null)
          }, 5000)
        })
        .catch( () => {
          setErrorMessage(`Information of ${existingPerson.name} has already been removed from the server`)
          setPersons(persons.filter(p => (p.id !== existingPerson.id)))
          setTimeout(() => {
          setErrorMessage(null)
          }, 5000)
        })
    }
    else {
      personsService
      .create(personObject)
      .then(returnedPerson => {
        setPersons(persons.concat(returnedPerson))
        setNewName('')
        setNewNumber('')
        setSuccessMessage(`Added ${newName.trim()}`)
        setTimeout(() => {
          setSuccessMessage(null)
        }, 5000)
      })
    }
  }

  const handleDelete = (person) => {
    if(!window.confirm(`Are you sure you want to delete person: ${person.name}?`)) return
    personsService
      .remove(person.id)
      .then(() => 
        setPersons(persons.filter(p => p.id !== person.id))
      )
      .catch(() => {
        setErrorMessage(`Information of ${person.name} has already been removed from the server`)
        setPersons(persons.filter(p => (p.id !== person.id)))
        setTimeout(() => {
          setErrorMessage(null)
          }, 5000)
      })
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <Notification successMessage={successMessage} errorMessage={errorMessage}/>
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
      <Persons personsToShow={personsToShow} handleDelete={handleDelete}/>
    </div>
  )
}

export default App