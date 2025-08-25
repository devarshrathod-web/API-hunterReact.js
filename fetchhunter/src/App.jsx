import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import axios from 'axios';
import Card from 'react-bootstrap/Card';

function App() {
  const [count, setCount] = useState([])


  function fetchdata(){
    axios.get('http://localhost:3000/product')
    .then((res)=>setCount(res.data))
    .catch((err)=>console.log(err))
  }

  useEffect(()=>{
    fetchdata();
  },[]);

  return (
    <>
  <Navbar expand="lg" className="bg-body-tertiary">
      <Container fluid>
        <Navbar.Brand href="#">Navbar scroll</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
            <Nav.Link href="#action1">Home</Nav.Link>
            <Nav.Link href="#action2">Link</Nav.Link>
            <NavDropdown title="Link" id="navbarScrollingDropdown">
              <NavDropdown.Item href="#action3">Action</NavDropdown.Item>
              <NavDropdown.Item href="#action4">
                Another action
              </NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#action5">
                Something else here
              </NavDropdown.Item>
            </NavDropdown>
            <Nav.Link href="#" disabled>
              Link
            </Nav.Link>
          </Nav>
          <Form className="d-flex">
            <Form.Control
              type="search"
              placeholder="Search"
              className="me-2"
              aria-label="Search"
            />
            <Button variant="outline-success">Search</Button>
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>


<div style={{display:"grid", gridTemplateColumns:"repeat(3,1fr)", justifyContent:"center", }}>
{count.map((el)=>(
    <div key={el.id}>
         <Card style={{ width: '18rem', height:"500px", margin:"60px"}}>
      <Card.Img variant="top" src={el.image} />
      <Card.Body>
        <Card.Title>{el.title}</Card.Title>
        <Card.Text> {el.price}</Card.Text>
         <Card.Text> {el.description}</Card.Text>
        
      </Card.Body>
    </Card>

    </div>
))}

</div>





    </>
  )
}

export default App
