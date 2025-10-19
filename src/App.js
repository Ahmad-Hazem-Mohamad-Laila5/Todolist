import "./App.css";
import Todolist from "./componants/todolist";
import { createTheme, ThemeProvider } from "@mui/material";
import { Todoscontexts } from "./contexts/todocontexts";
import { v4 as uuidv4 } from "uuid";
import { useState } from "react";
const theme = createTheme({ typography: { fontFamily: "a" } });

const initioltodos = [
  {
    id: uuidv4(),
    title: "قراءة كتاب",
    details: "اي شي المهم تكون رضيان",
    iscompleted: false,
  },
  {
    id: uuidv4(),
    title: "قراءة كتاب",
    details: "اي شي المهم تكون رضيان",
    iscompleted: false,
  },
  {
    id: uuidv4(),
    title: "قراءة كتاب",
    details: "اي شي المهم تكون رضيان",
    iscompleted: false,
  },
];
function App() {
  const [todos, settodos] = useState(initioltodos);

  return (
    <ThemeProvider theme={theme}>
      <div
        className="App"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
          direction: "rtl",
          background: "#191b1f",
        }}
      >
        <Todoscontexts.Provider value={{ todos, settodos }}>
          <Todolist />
        </Todoscontexts.Provider>
      </div>
    </ThemeProvider>
  );
}

export default App;
