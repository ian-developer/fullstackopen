const Header = ({course}) => <h2>{course.name}</h2>

const Content = ({course}) => {
  const total = course.parts.reduce((total, part) => total + part.exercises, 0)
  const partsElements = course.parts.map((part) => <p key={part.id}>{part.name} {part.exercises}</p>)

  return(
    <div>
     {partsElements}
     <strong>total of {total} exercises</strong>
    </div>
  )
}

const Course = ({courses}) => {
  return(
    <div>
      {courses.map((course) => 
      <div key={course.id}>
        <Header course={course}/>
        <Content course={course}/>
      </div>)}
    </div>
  )
}

export default Course