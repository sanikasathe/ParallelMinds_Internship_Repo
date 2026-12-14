
import { ThemeProvider } from "./Context/ThemeContext";
import AppContent from "./Components/AppContent";

function App() {
  return (
   
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
 
  );
}

export default App;
