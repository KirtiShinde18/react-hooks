import React from 'react'
import Card from './Card'

const LearnChildCompo = () => {
    
    // Compound Components -> sub Components

    return <>
    <div>LearnChildCompo</div>
    <Card>
        <Card.Header>Hello</Card.Header>
        <Card.Body>Body</Card.Body>
        <Card.Footer>Footer</Card.Footer>
    </Card>
  </>
}

export default LearnChildCompo