import { RouterProvider } from "react-router";
import { router } from "./app.routes.jsx";
import { AuthProvider } from "./features/auth/auth.context.jsx";
import { InterviewProvider } from "./features/interview/interview.context.jsx";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  return (
    <AuthProvider>
      <InterviewProvider>
        <RouterProvider router={router} />
        <div style={{ position: "fixed", top: 16, right: 16, zIndex: 9999 }}>
          <ThemeToggle />
        </div>
      </InterviewProvider>
    </AuthProvider>
  );
}

export default App;
