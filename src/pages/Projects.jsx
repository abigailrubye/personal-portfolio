import quizapp from "../assets/quizapp.png";
import exerciseapp from "../assets/exerciseapp.png";
import immersiveplatforms from "../assets/immersiveplatforms.png";


function Projects() {
  return (
    <div>
      <h1>My Projects</h1>

      <div>
        <h3>Project 1: Quiz App</h3>
        <img src={quizapp} alt="quizapp" width="500" />
        <p><a href="https://www.youtube.com/watch?v=LjsajDYt2P0">Demo Video</a></p>
        <p><a href="https://github.com/abigailrubye/QuizApp">GitHub Repository</a></p>
        <p>A quiz app built using React Native that displays questions one at a time. It supports three types of questions: true/false, multiple choice, and select-all-that-apply. At the end of the quiz, users are taken to a results page showing their final score.</p>
      </div>

      <div>
        <h3>Project 2: Exercise App</h3>
        <img src={exerciseapp} alt="exerciseapp" width="500" />
        <p><a href="https://www.youtube.com/watch?v=ttSVaWNX_C8">Demo Video</a></p>
        <p><a href="https://github.com/abigailrubye/ReactNativeExerciseApp">GitHub Repository</a></p>
        <p>A React Native fitness app that uses a navigation stack to move between screens. The Home screen displays a list of exercises using a FlatList, where each item navigates to either a repetition or duration exercise screen. Users can track activity, reset progress, and navigate between exercises, including suggested workouts and a return to the Home screen.</p>
      </div>

      <div>
        <h3>Project 3: Immersive Platforms</h3>
        <img src={immersiveplatforms} alt="immersiveplatforms" width="500" />
        <p><a href="https://www.youtube.com/watch?v=yCvVbiEugIE">Demo Video</a></p>
        <p>An immersive platforms project that has been refined into a fully playable and navigable experience. It focuses on improving user experience through better interaction design, accessibility, and clear navigation. The final build includes a walkthrough video, reflection, and documentation of the development process and collaboration.</p>
      </div>
    </div>
  );
}

export default Projects;
