import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Curriculum from "./pages/Curriculum";
import Learning from "./pages/Learning";
import LearningDetail from "./pages/LearningDetail";
import GitSetupTutorial from "./pages/GitSetupTutorial";
import GitIntroVideo from "./pages/GitIntroVideo";
import FirstRepositoryExercise from "./pages/FirstRepositoryExercise";
import CollaborativeWorkExercise from "./pages/CollaborativeWorkExercise";
import SpringBootOverview from "./pages/SpringBootOverview";
import BuildToolsContent from "./pages/BuildToolsContent";
import FirstSpringBootApp from "./pages/FirstSpringBootApp";
import RestApiExercise from "./pages/RestApiExercise";
import RestApi2Exercise from "./pages/RestApi2Exercise";
import SpringDataExercise from "./pages/SpringDataExercise";
import SpringMvcExercise from "./pages/SpringMvcExercise";
import SpringDiExercise from "./pages/SpringDiExercise";
import ThymeleafExercise from "./pages/ThymeleafExercise";
import SpringValidationExercise from "./pages/SpringValidationExercise";
import SpringData2Exercise from "./pages/SpringData2Exercise";
import SpringSecurityExercise from "./pages/SpringSecurityExercise";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/git-setup-tutorial"} component={GitSetupTutorial} />
      <Route path={"/git-intro-video"} component={GitIntroVideo} />
      <Route path={"/first-repository-exercise"} component={FirstRepositoryExercise} />
      <Route path={"/collaborative-work-exercise"} component={CollaborativeWorkExercise} />
      <Route path={"/springboot-overview"} component={SpringBootOverview} />
      <Route path={"/build-tools-content"} component={BuildToolsContent} />
      <Route path={"/first-springboot-app"} component={FirstSpringBootApp} />
      <Route path={"/rest-api-exercise"} component={RestApiExercise} />
      <Route path={"/rest-api-2-exercise"} component={RestApi2Exercise} />
      <Route path={"/spring-data-exercise"} component={SpringDataExercise} />
      <Route path={"/spring-mvc-exercise"} component={SpringMvcExercise} />
      <Route path={"/spring-di-exercise"} component={SpringDiExercise} />
      <Route path={"/thymeleaf-exercise"} component={ThymeleafExercise} />
      <Route path={"/spring-data-2-exercise"} component={SpringData2Exercise} />
      <Route path={"/spring-validation-exercise"} component={SpringValidationExercise} />
      <Route path={"/spring-security-exercise"} component={SpringSecurityExercise} />
      <Route path={"/learning"} component={Learning} />
      <Route path={"/learning/:id"} component={LearningDetail} />
      <Route path={"/curriculum"} component={Curriculum} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
