import { useRef, useState, useContext } from "react";
import ErrorList from "../../../../components/Errors/ErrorList/ErrorList";
import ErrorMessage from "../../../../components/Errors/ErrorMessage/ErrorMessage";
import LoadingSpinner from "../../../../components/LoadingSpinner/LoadingSpinner";
import { AuthContext } from "../../../../components/Layouts/AuthContext";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";

function LoginForm() {
  const navigate = useNavigate();

  const { loginUser, logoutUser } = useContext(AuthContext);

  const [validationErrors, setValidationErrors] = useState([]);
  const [requestError, setRequestError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const formRef = useRef(null);

  async function handleSubmit(event) {
    event.preventDefault();

    setValidationErrors([]);
    setRequestError(false);
    setIsLoading(false);

    // Get form data to send in API post request
    const formData = new FormData(event.currentTarget);
    const formProps = Object.fromEntries(formData);

    try {
      setIsLoading(true);

      const user = await loginUser(formProps);

      // Check if user.isAdmin
      if (user.isAdmin) {
        navigate("/", { replace: true });
      } else {
        await logoutUser();

        // Inform user they are not an admin
        toast.error("Admin access required.");

        // Reset login form
        formRef.current.reset();
        formRef.current.elements[0].focus();
      }
    } catch (error) {
      console.error(error);

      // Validation error check
      if (error?.errors) {
        setValidationErrors(error.errors);
      } else {
        setRequestError(true);
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      {requestError && <ErrorMessage />}
      {validationErrors.length > 0 && <ErrorList errors={validationErrors} />}

      <form onSubmit={handleSubmit} ref={formRef}>
        <label htmlFor="email">Email: </label>
        <input name="email" type="email" autoComplete="email" />

        <label htmlFor="password">Password: </label>
        <input type="password" name="password" autoComplete="current-password" />

        <button type="submit" disabled={isLoading}>
          {isLoading ? <LoadingSpinner size="small" /> : "Submit"}
        </button>
      </form>
    </>
  );
}

export default LoginForm;
