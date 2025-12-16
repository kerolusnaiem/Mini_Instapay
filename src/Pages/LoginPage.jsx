import { ErrorMessage, Field, Form, Formik } from "formik";
import { useEffect } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import * as yup from 'yup';




export default function LoginPage() {
   const navigate = useNavigate();

   const handleSubmit = (values) => {
      let dataVerfriction = true;
      if (dataVerfriction) {
         toast.success('Login Success');
         const userName = values.userEmail.split("@")[0];
         navigate('/insta', { state: { userName } });
         if (values.rememberIndex == true) {
            localStorage.setItem('haslogged', true);

         } else {
            sessionStorage.setItem('haslogged', true);
         }
      } else {
         toast.error('Wrong username or password');
      }
   };

   const test = yup.object({
      userEmail: yup.string().required('please fill this field').email('Enter a valid email'),
      userPassword: yup.string().required('Please fill this field').min(5),
      rememberIndex: yup.boolean().required(),
   });

   useEffect(() => {
      let haslogged = sessionStorage.getItem('haslogged');
      if (haslogged == "true") {
         navigate('/insta');
      }
   }, [])




   return (
      <div className="w-full h-dvh overflow-auto flex justify-center items-center bg-gray-400">
         <Formik validationSchema={test} initialValues={{ userEmail: "", userPassword: "", rememberIndex: false, }} onSubmit={handleSubmit}>
            <Form className="w-[400px] text-white bg-blue-900/80 rounded-2xl border shadow p-4 flex flex-col gap-3">
               <h1 className="text-[20px] font-bold">Hello, Please Login</h1>
               <Field name="userEmail" type="text" className="input w-full text-[18px] bg-blue-900/80 outline-0 border-2 border-b-blue-300 " placeholder="Enter your email" />
               <ErrorMessage name="userEmail" className="text-red-500 font-bold text-[16px]" component={'p'} />
               <Field name="userPassword" type="password" className="input w-full text-[18px] bg-blue-900/80 outline-0 border-2 border-b-blue-300 " placeholder="Enter your password" />
               <ErrorMessage name="userPassword" className="text-red-500 font-medium" component={'p'} />
               <label htmlFor="ch">
                  <Field name="rememberIndex" type="checkbox" className="checkbox checkbox-primary" />
                  Remember me
               </label>
               <button className="btn btn-primary text-[18px] font-bold" type="submit">Login</button>

            </Form>
         </Formik>
      </div>
   )
}
