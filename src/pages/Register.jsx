import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import Row from 'react-bootstrap/Row';
import { useNavigate } from 'react-router-dom';

function Register({setUser}) {
  const [validated, setValidated] = useState(false);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
    city: "",
    state: "",
    zip: ""
  });
  const [error, setError] = useState("");


  function handleChange(e) {
    const { name, value } = e.target;;
    setFormData({ ...formData, [name]: value })
  }

function handleSubmit(e) {
    e.preventDefault();

    setValidated(true);

    if (!formData.fullname ||
        !formData.email ||
        !formData.password ) {

        setError("Please fill in all required fields correctly");
        return;
    }

    setError("");

    const { password, ...userDetails } = formData;

    setUser(userDetails);
    navigate("/myaccount");
}

    return (
      <Form noValidate validated={validated} onSubmit={handleSubmit}>

        <Row className="mb-3">

          <Form.Group as={Col} md="4" controlId="validationCustom01">
            <Form.Label>Full name</Form.Label>
            <Form.Control
              required
              type="text"
              name="fullname"
              placeholder="Full name"
              value={formData.fullname}
              onChange={handleChange}
            />
            <Form.Control.Feedback>
              Looks good!
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group as={Col} md="4" controlId="validationCustom02">
            <Form.Label>email</Form.Label>
            <Form.Control
              required
              type="email"
              name="email"
              placeholder="enter your email"
              value={formData.email}
              onChange={handleChange}
            />
            <Form.Control.Feedback>
              Looks good!
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group as={Col} md="4" controlId="validationCustomUsername">
            <Form.Label>Password</Form.Label>
            <InputGroup hasValidation>
              <InputGroup.Text id="inputGroupPrepend">
              </InputGroup.Text>

              <Form.Control
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder=""
                aria-describedby="inputGroupPrepend"
                required
              />

              <Form.Control.Feedback type="invalid">
                Please enter password.
              </Form.Control.Feedback>
            </InputGroup>
          </Form.Group>

        </Row>

        <Row className="mb-3">

          <Form.Group as={Col} md="6" controlId="validationCustom03">
            <Form.Label>City</Form.Label>
            <Form.Control
              type="text"
              name="city"
              placeholder="City"
              value={formData.city}
              onChange={handleChange}
              required
            />
            <Form.Control.Feedback type="invalid">
              Please provide a valid city.
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group as={Col} md="3" controlId="validationCustom04">
            <Form.Label>State</Form.Label>
            <Form.Control
              type="text"
              name="state"
              placeholder="State"
              value={formData.state}
              onChange={handleChange}
              required
            />
            <Form.Control.Feedback type="invalid">
              Please provide a valid state.
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group as={Col} md="3" controlId="validationCustom05">
            <Form.Label>Zip</Form.Label>
            <Form.Control
              type="text"
              name="zip"
              placeholder="Zip"
              value={formData.zip}
              onChange={handleChange}
              required
            />
            <Form.Control.Feedback type="invalid">
              Please provide a valid zip.
            </Form.Control.Feedback>
          </Form.Group>

        </Row>

        <Form.Group className="mb-3">
          <Form.Check
            required
            label="Agree to terms and conditions"
            feedback="You must agree before submitting."
            feedbackType="invalid"
          />
        </Form.Group>

        <Button type="submit">Submit form</Button>

        {error && <p className="text-danger">{error}</p>}

      </Form>
    );
  }

export default Register;