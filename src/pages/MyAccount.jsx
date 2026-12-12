// import { Container, Row, Col, ListGroup } from 'react-bootstrap';
// import { useContext } from "react"
// import { UserContext } from '../context/UserContext';


// function MyAccount() {
//  const {user}= useContext(UserContext);


//   if (!user) {
//     return (
//       <h4 className="text-center mt-4">
//         Please register first
//       </h4>
//     );
//   }

//   return (
    
//     <Container className="mt-4">
//       <Row>
//         <Col>
        
//           <h4>My Account</h4>
//         </Col>
//       </Row>

//       <Row>
//         <Col md={6}>
//           <ListGroup>

//             <ListGroup.Item>
//               Full Name: {user.fullname}
//             </ListGroup.Item>

//             <ListGroup.Item>
//               Email: {user.email}
//             </ListGroup.Item>

//             <ListGroup.Item>
//               City: {user.city}
//             </ListGroup.Item>

//             <ListGroup.Item>
//               State: {user.state}
//             </ListGroup.Item>

//             <ListGroup.Item>
//               Zip: {user.zip}
//             </ListGroup.Item>

//           </ListGroup>
//         </Col>
//       </Row>
//     </Container>
//   );
// }

// export default MyAccount;