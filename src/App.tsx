import MainLayout from "./pages/layout/MainLayout"
import ThemeProvider from "./providers/ThemeProvider"

function App() {

  return (
    <ThemeProvider>
      <MainLayout />
    </ThemeProvider>
    
  )
}

export default App
