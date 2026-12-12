import { Container, Form, Table } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { changeUserRole } from '../redux/userSlice';
import { changeUserStatus } from "../redux/userSlice";
import { toast } from 'react-toastify';
function ListUsers() {
  const handleStatusChange = (id) => {

    dispatch(changeUserStatus(id));

    toast.success("User status changed successfully!");
};
  const users = useSelector((state) => state.userState.users);
  const dispatch = useDispatch();

  function handleRoleChange(event, userId) {
  const role = event.target.value;

  dispatch(changeUserRole({ id: userId, role }));
  toast.success('Role changed successfully!');
}

  return (
    <Container className="mt-4">
      <h1 className="h4">List Users</h1>

      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>#</th>
            <th>Full Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user, index) => (
            <tr key={user.id}>
              <td>{index + 1}</td>
              <td>{user.fullName}</td>
              <td>{user.email}</td>
              <td>
                <Form.Select
                  aria-label={`Role for ${user.fullName}`}
                  value={user.role ?? 'user'}
                  onChange={(event) => handleRoleChange(event, user.id)}
                >
                  <option value="admin">Admin</option>
                  <option value="seller">Seller</option>
                  <option value="user">User</option>
                </Form.Select>
              </td>
             <td>
    <Form.Check
        type="switch"
        id={`status-${user.id}`}
        checked={user.status !== false}
        label={user.status !== false ? "Active" : "Inactive"}
        onChange={() => handleStatusChange(user.id)}
    />
</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
}

export default ListUsers;