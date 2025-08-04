import useAuthCheck from "./hooks/useAuthCheck";
import { routes } from "./routes/Router";
import useAuthCheck from "./hooks/useAuthCheck";

function App() {
  const Router = routes;
  const authChecked = useAuthCheck();
  return !authChecked ? (
    <AuthLoader />
  ) : (
    <div className="font-inter select-none bg-white-500">
      <RouterProvider router={Router} />
      <NotifyContainer />
      {/* <LogoutModal /> */}
      {/* <AuthRequireModal /> */}
    </div>
  );
}

export default App;
