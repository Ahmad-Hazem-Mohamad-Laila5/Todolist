import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import { Divider } from "@mui/material";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import Todo from "./todo.js";
import { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import { useContext } from "react";
import { Todoscontexts } from "../contexts/todocontexts.js";
export default function Todolist() {
  const { todos, settodos } = useContext(Todoscontexts);
  const [displayedtodotype, setdisplayedtodotype] = useState("all");

  const completedtodos = todos.filter((t) => {
    return t.iscompleted;
  })
  const noncompletedtodos = todos.filter((t) => {
    return !t.iscompleted;
  })

  let todostoberender = todos
  if (displayedtodotype === "completed") {
    todostoberender = completedtodos;
  } else if (displayedtodotype === "non-completed") {
    todostoberender = noncompletedtodos;
  } else {
    todostoberender = todos;
  }
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [titleinputs, settitleinputs] = useState("");

  const todojsx = todostoberender.map((t) => {
    return <Todo key={t.id} todo={t} />;
  });
  function changedisplayedtype(e) {
   setdisplayedtodotype(e.target.value)
 }
  function handelclick() {
    const newtodo = {
      id: uuidv4(),
      title: titleinputs,
      details: "",
      iscompleted: false,
    };
    const updatetodos = [...todos, newtodo];
    settodos(updatetodos);
    localStorage.setItem("todos", JSON.stringify(updatetodos));
    settitleinputs("");
  }
  useEffect(() => {
    const storagetodos = JSON.parse(localStorage.getItem("todos")) ?? [];
    settodos(storagetodos);
  }, []);

  return (
    <Container maxWidth="sm">
      <Card sx={{ minWidth: 275}} style={{maxHeight:"80vh" , overflow:"auto" }}>
        <CardContent>
          <Typography variant="h2" style={{ fontWeight: "bold" }}>
            مهامي
          </Typography>
          <Divider />
          {/* button togle */}
          <ToggleButtonGroup
            value={displayedtodotype}
            exclusive
            onChange={changedisplayedtype}
            aria-label="text alignment"
            style={{ marginTop: "30px" }}
          >
            <ToggleButton value="non-completed">غير المنجز</ToggleButton>
            <ToggleButton value="completed">المنجز</ToggleButton>
            <ToggleButton value="all">الكل</ToggleButton>
          </ToggleButtonGroup>
          {/* button togle */}

          {todojsx}

          <Grid container spacing={2} style={{ marginTop: "15px" }}>
            <Grid size={8}>
              <TextField
                value={titleinputs}
                onChange={(e) => {
                  settitleinputs(e.target.value);
                }}
                style={{ width: "100%" }}
                id="outlined-basic"
                label="عنوان المهمة"
                variant="outlined"
              />
            </Grid>
            <Grid
              size={4}
              display="flex"
              justifyContent="space-around"
              alignContent="center"
            >
              <Button
                disabled={titleinputs.length ===0}
                onClick={handelclick}
                style={{ width: "100%" }}
                variant="contained"
              >
                اضافة
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Container>
  );
}
