import React from 'react'
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';

export default function Inport() {
  return (
    <div className='mina'>
      <br />
      <br />
      
          <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
        <Form.Label>conatct section

        </Form.Label>
        <br />
        <Form.Control type="email" placeholder="name@example.com" />
      </Form.Group>
      <FloatingLabel
        controlId="floatingInput"
        label="Email address"
        className="mb-3"
      >
        <Form.Control type="email" placeholder="name@example.com" />
      </FloatingLabel>
      <FloatingLabel controlId="floatingPassword" label="Password">
        <Form.Control type="password" placeholder="Password" />
      </FloatingLabel>
      
      <FloatingLabel
        controlId="floatingTextarea"
        label="Comments"
        className="mb-3"
      >
        <Form.Control as="textarea" placeholder="Leave a comment here" />
      </FloatingLabel>
<button className="btn-53">
  <div className="original">Button</div>
  <div className="letters">
    
    <span>B</span>
    <span>U</span>
    <span>T</span>
    <span>T</span>
    <span>O</span>
    <span>N</span>
  </div>
</button>

    </div>
  );
}


