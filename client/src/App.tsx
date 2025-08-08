import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { ThemeProvider } from "./components/ui/theme-provider"
import { Toaster } from "./components/ui/toaster"
import { Layout } from "./components/Layout"
import { HomePage } from "./pages/HomePage"
import { StoriesPage } from "./pages/StoriesPage"
import { StoryDetailPage } from "./pages/StoryDetailPage"
import { AddStoryPage } from "./pages/AddStoryPage"
import { EditStoryPage } from "./pages/EditStoryPage"
import { CharactersPage } from "./pages/CharactersPage"
import { CharacterDetailPage } from "./pages/CharacterDetailPage"
import { AddCharacterPage } from "./pages/AddCharacterPage"
import { EditCharacterPage } from "./pages/EditCharacterPage"
import { WrestlingPage } from "./pages/WrestlingPage"
import { CreateMatchPage } from "./pages/CreateMatchPage"
import { MatchViewPage } from "./pages/MatchViewPage"
import { SettingsPage } from "./pages/SettingsPage"
import { BlankPage } from "./pages/BlankPage"

function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="ui-theme">
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="stories" element={<StoriesPage />} />
            <Route path="stories/:id" element={<StoryDetailPage />} />
            <Route path="stories/add" element={<AddStoryPage />} />
            <Route path="stories/:id/edit" element={<EditStoryPage />} />
            <Route path="characters" element={<CharactersPage />} />
            <Route path="characters/:id" element={<CharacterDetailPage />} />
            <Route path="characters/add" element={<AddCharacterPage />} />
            <Route path="characters/:id/edit" element={<EditCharacterPage />} />
            <Route path="wrestling" element={<WrestlingPage />} />
            <Route path="wrestling/create" element={<CreateMatchPage />} />
            <Route path="wrestling/match/:id" element={<MatchViewPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
          <Route path="*" element={<BlankPage />} />
        </Routes>
      </Router>
      <Toaster />
    </ThemeProvider>
  )
}

export default App