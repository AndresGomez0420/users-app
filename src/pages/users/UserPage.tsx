import Grid from '@mui/material/Grid'
import { useEffect, useState } from 'react';
import { Stack } from '@mui/system';
import styled from '@emotion/styled';
import { AppBar, Avatar, Button, Card, CardContent, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, FormControl, IconButton, InputLabel, MenuItem, Paper, Select, SelectChangeEvent, Table, TableBody, TableCell, tableCellClasses, TableContainer, TableHead, TableRow, Toolbar, Typography } from "@mui/material";
import { Add, Delete, Edit, Female, InfoOutlineRounded, Male, ManageAccounts, Visibility } from '@mui/icons-material';
import { toast } from "react-toastify";
import { ColumnsInterface } from "../../interfaces/columns.interface";
import { useUser } from '../../hooks/useUser';
import { Loader } from '../../components/Loader/Loader';
import { UserInterface } from '../../interfaces/user.interface';
import { UserForm } from '../../components/user-form/UserForm';
import { ModalBasic } from '../../components/modal-basic/ModalBasic';
import { UserFormValues } from '../../interfaces/user-form-values.interface';


const columns: ColumnsInterface[] = [
  { dataKey: 1, label: 'Picture', width: "10%" }, // large
  { dataKey: 2, label: 'Name', width: "20%" }, // title | first | last
  { dataKey: 3, label: 'Phone', width: "20%" },
  { dataKey: 4, label: 'Gender', width: "10%" },
  { dataKey: 5, label: 'Email', width: "20%" },
  { dataKey: 6, label: 'Direction', width: "30%" }, // state | city | postcode
  { dataKey: 7, label: 'Actions', width: "30%" } // state | city | postcode
];

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: 'black',
  },
  color: 'white',
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  '&:last-child td, &:last-child th': {
    border: 0,
  },
}));



export function UserPage() {

  const { getAllUsersRandom, deleteUser } = useUser();

  const [loading, setLoading] = useState(false);
  const [numberParam, setNumberParam] = useState(10);

  const [users, setUsers] = useState<UserFormValues[]>([]);
  const [usersRandom, setUsersRandom] = useState<UserInterface[]>([]);

  const [action, setAction] = useState("");
  const [open, setOpen] = useState(false);
  const [showModalView, setShowModalView] = useState(false);
  const [showModalAdd, setShowModalAdd] = useState(false);
  const [showModalEdit, setShowModalEdit] = useState(false);
  const [showModalDelete, setShowModalDelete] = useState(false);

  const [userId, setUserId] = useState<string | null>(null);
  const [userName, setUserName] = useState<string | null>(null);
  const [viewUserData, setViewUserData] = useState<UserInterface | null>(null);
  const [editUserData, setEditUserData] = useState<UserInterface | null>(null);

   const onClose = () => setOpen((prev) => !prev);
  const openCloseModalView = () => setShowModalView((prev) => !prev);
  const openCloseModalAdd = () => setShowModalAdd((prev) => !prev);
  const openCloseModalEdit = () => setShowModalEdit((prev) => !prev);
  const openCloseModalDelete = () => setShowModalDelete((prev) => !prev);

  useEffect(() => {
    getAllUsersListApiRandom();
    // getUsersListBackend();
  }, [numberParam]);

  const getAllUsersListApiRandom = () => {
    setLoading(true);
    getAllUsersRandom(numberParam).then((response) => {
      setUsersRandom(response.results);
    });
    setTimeout(() => {
      setLoading(false);
    }, 3000);
  };

  const getUsersListBackend = () => {
    // setLoading(true);
    // getAllUsers().then((response) => {
    //   setUsers(response.results);
    //   setLoading(false);
    // });
  }

   const handleNumberParam = (event: any) => {
    setNumberParam(event.target.value);
  };

  const openViewUser = (user: UserInterface) => {
    setAction("view");
    setViewUserData(user);
    openCloseModalView();
  }

  const openEditUser = (user: UserInterface) => {
    setAction("edit");
    setEditUserData(user);
    openCloseModalEdit();
  }

  const openDeleteUser = (user: UserInterface) => {
    setAction("delete");
    setUserId(user.login.uuid);
    setUserName(user.name.title+". "+user.name.first+" "+user.name.last);
    openCloseModalDelete();
  }

  const confirmDeleteUser = () => {
    deleteUser(userId!).then((response) => {
      if (response.estatus === 200) {
        toast.success("Usuario eliminado correctamente", { progress: undefined });
        openCloseModalDelete();
        getUsersListBackend();
      } else {
        toast.error("Hubo un error al intentar eliminar el usuario", { progress: undefined });
      }
    });
  };


  return (
    <Grid container>
      {
        loading ? ( <Loader /> ) :
        (
          <Grid container width="100%" spacing={5} bgcolor={ "rgb(34, 34, 34)" }>
            <Grid size={12}>
              <AppBar position="static" style={{ background: "#263238" }}>
                <Toolbar color="primary">
                  <Typography variant="h6" color="info" sx={{ flexGrow: 1 }}>
                    LOOP CONEXIÓN EMPRESARIAL
                  </Typography>
                  <Typography variant="h6" color="warning" sx={{ flexGrow: 1.5 }}>
                    Test Full Stack Developer
                  </Typography>
                  <Button variant="outlined" startIcon={<InfoOutlineRounded />} onClick={onClose}>
                    INSTRUCTIONS
                  </Button>
                </Toolbar>
              </AppBar>
            </Grid>
      
            <Grid container size={12} marginInline={20}>
              <Grid size={10} color="white">
                <Card style={{ color: 'white', background: "#263238" }}>
                    <CardContent>
                      <Stack direction="row" marginInline={2}>
                        <ManageAccounts fontSize='large' />
                        <Typography variant="h5" sx={{ flexGrow: 1 }} style={{ marginLeft: '10px', marginTop: '4px' }}>
                          API Random Users
                        </Typography>
                        <Button variant='contained' color='success' onClick={openCloseModalAdd}>
                          <Add />
                        </Button>
                      </Stack>
                    </CardContent>
                </Card>
              </Grid>
      
              <Grid size={2} color="white">
                <Card style={{ color: 'white', background: "#535c60ff", paddingInline: 10 }}>
                  <FormControl variant="standard" color='info' sx={{ m: 1, minWidth: 120 }} fullWidth>
                    <InputLabel>Results</InputLabel>
                    <Select value={numberParam} color='info' onChange={handleNumberParam}>
                      <MenuItem value={10}>10</MenuItem>
                      <MenuItem value={20}>20</MenuItem>
                      <MenuItem value={30}>30</MenuItem>
                      <MenuItem value={40}>40</MenuItem>
                      <MenuItem value={50}>50</MenuItem>
                    </Select>
                  </FormControl>
                </Card>
              </Grid>
            </Grid>
      
            <Grid size={12} marginInline={20} marginBottom={20}>
              <TableContainer component={Paper} sx={{ bgcolor: '#263238', color: 'white' }}>
                <Table sx={{ minWidth: 700 }} aria-label="customized table">
                  <TableHead>
                    <TableRow>
                      {columns.map((row) => (
                        <StyledTableCell align='left' style={{ width: row.width }} key={row.dataKey}>{row.label}</StyledTableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {usersRandom.map((u) => (
                      <StyledTableRow key={u.login.uuid}>
                        <StyledTableCell align="left">
                          <Avatar alt={u.name.first +" "+ u.name.last} src={u.picture.large}
                            sx={{ width: 45, height: 45 }} 
                        /></StyledTableCell>
                        <StyledTableCell align='left'>{u.name.title +". "+ u.name.first +" "+ u.name.last}</StyledTableCell>
                        <StyledTableCell align="left">{u.phone}</StyledTableCell>
                        <StyledTableCell align="left">{ u.gender === "male" ? (<Male color='info' />) : (<Female color='secondary' />) }</StyledTableCell>
                        <StyledTableCell align="left">{u.email}</StyledTableCell>
                        <StyledTableCell align="left">{u.location.state +", "+ u.location.city +", CP "+ u.location.postcode}</StyledTableCell>
                        <StyledTableCell align="left">
                          <Stack direction="row" spacing={3}>
                            <IconButton><Visibility color='info' onClick={() => openViewUser(u)} /></IconButton>
                            <IconButton onClick={() => openEditUser(u)}><Edit color='warning' /></IconButton>
                            <IconButton onClick={() => openDeleteUser(u)}><Delete color="error" /></IconButton>
                          </Stack>

                        </StyledTableCell>
                      </StyledTableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Grid>
          </Grid>
        )
      }

      <ModalBasic
        showModal={showModalView}
        openCloseModal={openCloseModalView}
        title={"User"}
        body={
          <UserForm
            action={action}
            userId={null}
            viewUserData={viewUserData}
            editUserData={null} 
            openCloseModal={openCloseModalView} 
            getUsersListBackend={getUsersListBackend} 
          />
        }
      />

      <Dialog open={open} onClose={onClose}>
        <DialogTitle>Instrucciones a realizar para el test Full Stack Developer</DialogTitle>
        <DialogContent>
          <DialogContentText>
            <strong>ENCARGADO: Carlos Ortega</strong>
            <hr />
            Durante este test, las tecnologias / herramientas a ocupar para el desarrollo de un backend desde cero seran:
            <ul>
              <li>Java 17</li>
              <li>Spring Boot</li>
              <li>Modulos que permitan implementar</li>
              <ol>JPA</ol>
              <ol>Getters y Setters</ol>
              <ol>Anotaciones Web</ol>
              <ol>Dev tools comunes a ocupar</ol>
              <ol>Conectores para base de datos</ol>
              <li>Base de datos dockerizada</li>
              <ol>Debe crearse / inicializarse desde un archivo .yml</ol>
              <li>PostgreSQL client v15/v16</li>
              <ol>Crear el usuario root con los suficientes permisos para crear, editar y eliminar tablas de datos</ol>
            </ul>
            <hr />
            Los criterios a evaluar seran desde el conocimiento del negocio, buenas practicas de programacion, limpieza del 
            codigo, arquitectura del sistema, logica funcional, logica estructural, manejo de excepciones, registro de errores 
            y manejo de los datos.
            <br />
            Todo esto debe ser desarrollado durante el día de hoy y el codigo que implementaran debera subirse a un repositorio
            de GitHub y establecerlo como publico proporcionandome por privado el link para aceder a el y conectarlo con este 
            frontal de prueba.
            <br /><br />
            <strong>PD:</strong> La creacion del backend desde cero la pueden hacer desde la pagina 
            de <a href="https://start.spring.io/" target="_blank">Spring Initializr</a> añadiendo el lenguaje, version y modulos 
            a ocupar los cuales ya deben ser capaces de saber que es lo que necesitaran y como lo deben implementar.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose} autoFocus>
            De acuerdo
          </Button>
        </DialogActions>
      </Dialog>

      <ModalBasic
        showModal={showModalAdd}
        openCloseModal={openCloseModalAdd}
        title={"Create new user"}
        body={
          <UserForm 
            action={action} 
            userId={null}
            viewUserData={null}
            editUserData={null} 
            openCloseModal={openCloseModalEdit} 
            getUsersListBackend={getUsersListBackend} 
          />
        }
      />

      <ModalBasic
        showModal={showModalEdit}
        openCloseModal={openCloseModalEdit}
        title={"Edit user"}
        body={
          <UserForm 
            action={action} 
            userId={userId} 
            viewUserData={null}
            editUserData={editUserData} 
            openCloseModal={openCloseModalEdit} 
            getUsersListBackend={getUsersListBackend} 
          />
        }
      />

      <Dialog
        open={showModalDelete}
        onClose={openCloseModalDelete}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle className="text-center">
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={{ xs: 1, sm: 2, md: 4 }} width="100%" flex="display" justifyContent="center">
            <Delete color='error' style={{ marginTop: 3 }} />
            <span style={{ marginLeft: 10 }}>ELIMINAR</span>
          </Stack>
        </DialogTitle>
        <DialogContent className="text-center">
          <DialogContentText className="my-3">Esta seguro que desea eliminar al usuario ?</DialogContentText>
          <DialogContentText>{<strong>{userName}</strong>}</DialogContentText>
        </DialogContent>
        <DialogActions className="mx-3 mb-3 d-flex justify-content-between">
          <Button
            autoFocus
            onClick={openCloseModalDelete}
            variant="contained"
            color="error"
          >
            Cancelar
          </Button>
          <Button
            autoFocus
            onClick={confirmDeleteUser}
            variant="contained"
            color="success"
          >
            Aceptar
          </Button>
        </DialogActions>
      </Dialog>
    </Grid>
  );
};


