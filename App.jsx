import React, { Suspense } from "react";
import AppRoutes from "./routes/AppRoutes";

const App = () => (
  <Suspense fallback={<div>Loading page...</div>}>
    <AppRoutes />
  </Suspense>
);

export default App;
