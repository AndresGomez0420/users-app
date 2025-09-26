import Grid from '@mui/material/Grid';
import { Button, MenuItem, TextField } from '@mui/material';
import { useFormik } from 'formik';
import { UserFormValues } from '../../interfaces/user-form-values.interface';
import { UserInterface } from '../../interfaces/user.interface';
import * as Yup from 'yup';
import { toast } from "react-toastify";
import { useEffect, useState } from 'react';
import { useUser } from '../../hooks/useUser';



interface UserProps {
    action: string;
    userId: string | null;
    viewUserData: UserInterface | null;
    editUserData: UserInterface | null;
    openCloseModal: () => void;
    getUsersListBackend: () => void;
}

export function UserForm({ action, userId, viewUserData, editUserData, openCloseModal, getUsersListBackend }: UserProps) {

    const { postUser, putUser } = useUser();

    const [nameButton, setNameButton] = useState("");

    useEffect(() => {
    if (action === "edit" && editUserData != null) {
      setNameButton("EDITAR");
      formik.setValues({
        uuid: editUserData.login.uuid,
        picture_large: editUserData.picture.large,
        name_title: editUserData.name.title,
        first_name: editUserData.name.first,
        last_name: editUserData.name.last,
        gender: editUserData.gender,
        phone: editUserData.phone,
        email: editUserData.email,
        state: editUserData.location.state,
        city: editUserData.location.city,
        postcode: editUserData.location.postcode as number,
      });
    } else if (action === "view" && viewUserData != null) {
      formik.setValues({
        uuid: viewUserData.login.uuid,
        picture_large: viewUserData.picture.large,
        name_title: viewUserData.name.title,
        first_name: viewUserData.name.first,
        last_name: viewUserData.name.last,
        gender: viewUserData.gender,
        phone: viewUserData.phone,
        email: viewUserData.email,
        state: viewUserData.location.state,
        city: viewUserData.location.city,
        postcode: viewUserData.location.postcode as number,
      });
    } else {
      setNameButton("GUARDAR");
      formik.resetForm();
    }
  }, [editUserData]);

    const validationSchema = Yup.object({
        picture_large: Yup.string().url('Debe ser una URL').required('Requerido'),
        name_title: Yup.string().required('Requerido'),
        first_name: Yup.string().required('Requerido'),
        last_name: Yup.string().required('Requerido'),
        phone: Yup.string().required('Requerido'),
        gender: Yup.string().required('Requerido'),
        email: Yup.string().email('Email inválido').required('Requerido'),
        state: Yup.string().required('Requerido'),
        city: Yup.string().required('Requerido'),
        postcode: Yup.number().required('Requerido')
    });

  const formik = useFormik<UserFormValues>({
    initialValues: {
        uuid: '',
        picture_large: '',
        name_title: '',
        first_name: '',
        last_name: '',
        gender: '',
        phone: '',
        email: '',
        state: '',
        city: '',
        postcode: 0,
    },
    validationSchema,
    onSubmit: (values) => {
      console.log(userId)
        console.log('Valores enviados', values);
        if(action === "edit") {
          putUser(values).then((response) => {
            if (response.estatus === 1) {
                toast.success("Usuario editado correctamente", { progress: undefined });
                openCloseModal();
                getUsersListBackend();
            } else {
                toast.error("Hubo un error al intentar editar el usuario", { progress: undefined });
            }
          });
        } else {
          postUser(values).then((response) => {
            if (response.estatus === 200) {
                toast.success("Usuario guardado correctamente", { progress: undefined });
                openCloseModal();
                getUsersListBackend();
            } else {
                toast.error("Hubo un error al intentar guardar el usuario", { progress: undefined });
            }
          }); 
        }
    },
  });



  return (
    <form onSubmit={formik.handleSubmit}>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12 }}>
          <TextField
            fullWidth
            label="Picture (large)"
            name="picture_large"
            disabled={viewUserData != null}
            value={formik.values.picture_large}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.picture_large && Boolean(formik.errors.picture_large)}
            helperText={formik.touched.picture_large && formik.errors.picture_large}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <TextField
            fullWidth
            label="Title"
            name="name_title"
            disabled={viewUserData != null}
            value={formik.values.name_title}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.name_title && Boolean(formik.errors.name_title)}
            helperText={formik.touched.name_title && formik.errors.name_title}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <TextField
            fullWidth
            label="First Name"
            name="first_name"
            disabled={viewUserData != null}
            value={formik.values.first_name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.first_name && Boolean(formik.errors.first_name)}
            helperText={formik.touched.first_name && formik.errors.first_name}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <TextField
            fullWidth
            label="Last Name"
            name="last_name"
            disabled={viewUserData != null}
            value={formik.values.last_name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.last_name && Boolean(formik.errors.last_name)}
            helperText={formik.touched.last_name && formik.errors.last_name}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <TextField
            fullWidth
            select
            label="Gender"
            name="gender"
            disabled={viewUserData != null}
            value={formik.values.gender}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.gender && Boolean(formik.errors.gender)}
            helperText={formik.touched.gender && formik.errors.gender}
          >
            <MenuItem value="male">Male</MenuItem>
            <MenuItem value="female">Female</MenuItem>
          </TextField>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <TextField
            fullWidth
            label="Phone"
            name="phone"
            disabled={viewUserData != null}
            value={formik.values.phone}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.phone && Boolean(formik.errors.phone)}
            helperText={formik.touched.phone && formik.errors.phone}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <TextField
            fullWidth
            label="Email"
            name="email"
            disabled={viewUserData != null}
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.email && Boolean(formik.errors.email)}
            helperText={formik.touched.email && formik.errors.email}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <TextField
            fullWidth
            label="State"
            name="state"
            disabled={viewUserData != null}
            value={formik.values.state}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.state && Boolean(formik.errors.state)}
            helperText={formik.touched.state && formik.errors.state}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <TextField
            fullWidth
            label="City"
            name="city"
            disabled={viewUserData != null}
            value={formik.values.city}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.city && Boolean(formik.errors.city)}
            helperText={formik.touched.city && formik.errors.city}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <TextField
            fullWidth
            type="number"
            label="Postcode"
            name="postcode"
            disabled={viewUserData != null}
            value={formik.values.postcode}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.postcode && Boolean(formik.errors.postcode)}
            helperText={formik.touched.postcode && formik.errors.postcode}
          />
        </Grid>
        
        <Grid size={{ xs: 12 }} display="flex" justifyContent="end">
          {
            viewUserData == null && (
              <Button type="submit" variant="contained" color="primary" size='large'>
                {nameButton}
              </Button>
            )
          }
        </Grid>
      </Grid>
    </form>
  );
}