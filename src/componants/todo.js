import * as React from "react";

import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import CheckIcon from "@mui/icons-material/Check";
import IconButton from "@mui/material/IconButton";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import { useContext } from "react";
import { Todoscontexts } from "../contexts/todocontexts";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";

export default function Todo({ todo }) {
  const { todos, settodos } = useContext(Todoscontexts);
  const [showupdate, setshowupdate] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const [update, setupdate] = React.useState({
    title: todo.title,
    details: todo.details,
  });

  function handelclickbutton() {
    const updatetodos = todos.map((t) => {
      if (t.id === todo.id) {
        if (t.iscompleted === true) {
          t.iscompleted = false;
        } else {
          t.iscompleted = true;
        }
      }
      return t;
    });
    settodos(updatetodos);
    localStorage.setItem("todos", JSON.stringify(updatetodos));
  }
  function deletclick() {
    setOpen(true);
  }
  function handelclose() {
    setOpen(false);
  }

  function handeldeletconfirm() {
    const updatetodos = todos.filter((t) => {
      // if (t.id == todo.id) {
      //     return false;
      // } else {
      //     return true;
      // }

      return t.id !== todo.id;
    });

    settodos(updatetodos);
    localStorage.setItem("todos", JSON.stringify(updatetodos));
  }
  function handelupdateshow() {
    setshowupdate(true);
  }
  function handelcloseshow() {
    setshowupdate(false);
  }
  function updateconfirm() {
    const updatelist = todos.map((t) => {
      if (t.id === todo.id) {
        return { ...t, title: update.title, details: update.details };
      } else {
        return t;
      }
    });

    settodos(updatelist);
    localStorage.setItem("todos", JSON.stringify(updatelist));

    setshowupdate(false);
  }

  return (
    <>
      <Dialog
        open={open}
        style={{ direction: "rtl" }}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          {"Use Google's location service?"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            هل انت متأكد من الحذف
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handelclose}>اغلاق</Button>
          <Button autoFocus onClick={handeldeletconfirm}>
            نعم
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog
        open={showupdate}
        style={{ direction: "rtl" }}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          {"هل تريد تعديل المهمة ؟"}
        </DialogTitle>
        <DialogContent>
          <TextField
            value={update.title}
            onChange={(e) => setupdate({ ...update, title: e.target.value })}
            autoFocus
            required
            margin="dense"
            id="name"
            name="email"
            label="اضفافة تفاصيل المهمة الجديدة"
            fullWidth
            variant="standard"
          />
          <TextField
            value={update.details}
            onChange={(e) => setupdate({ ...update, details: e.target.value })}
            autoFocus
            required
            margin="dense"
            id="name"
            name="email"
            label="اضفافة تفاصيل المهمة الجديدة"
            fullWidth
            variant="standard"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handelcloseshow}>اغلاق</Button>
          <Button autoFocus onClick={updateconfirm}>
            تعديل
          </Button>
        </DialogActions>
      </Dialog>
      <Card
        className="todocard"
        sx={{
          minWidth: 275,
          background: "#283593",
          color: "white",
          marginTop: "5px",
        }}
      >
        <CardContent>
          <Grid container spacing={2}>
            <Grid size={8}>
              <Typography sx={{ textAlign: "right" , textDecoration: todo.iscompleted ? "line-through" : "none"}} variant="h5">
                {todo.title}
              </Typography>
              <Typography sx={{ textAlign: "right" }} variant="h6">
                {todo.details}
              </Typography>
            </Grid>
            <Grid
              size={4}
              display="flex"
              justifyContent="space-around"
              alignContent="center"
            >
              <IconButton
                onClick={handelclickbutton}
                className={"iconbutton"}
                aria-label="delete"
                style={{
                  background: todo.iscompleted ? "#8bc34a" : "white",
                  color: todo.iscompleted ? "white" : "#8bc34a",
                  border: "solid #8bc34a 3px",
                }}
              >
                <CheckIcon />
              </IconButton>
              <IconButton
                onClick={deletclick}
                className={"iconbutton"}
                aria-label="delete"
                style={{
                  color: "red",
                  background: "white",
                  border: "solid red 3px",
                }}
              >
                <DeleteOutlineOutlinedIcon />
              </IconButton>

              <IconButton
                onClick={handelupdateshow}
                className={"iconbutton"}
                color="secondary"
                aria-label="add an alarm"
                style={{
                  color: "#176aaa",
                  background: "white",
                  border: "solid #176aaa 3px",
                }}
              >
                <EditOutlinedIcon />
              </IconButton>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}
