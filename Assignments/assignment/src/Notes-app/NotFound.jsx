import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div>
      <h2>404 - Page Not Found</h2>
      <Link to="/">Go back to home Page</Link>
    </div>
  );
};

export default NotFound;
