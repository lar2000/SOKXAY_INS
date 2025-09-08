import Swal from "sweetalert2";
import { toast } from 'react-toastify';

const alertSuccess = (title, text ) => {
  return Swal.fire({
    icon: "success",
    title: title,
    text: text,
    confirmButtonText: "ຕົກລົງ",
  });
};

const alertError = (title,text) => {
  return Swal.fire({
    icon: "error",
    title: title,
    text: text,
    confirmButtonText: "ຕົກລົງ",
  });
};

const alertConfirm = (title = "ຢືນຢັນການລຶບ", text = "ທ່ານແນ່ໃຈບໍ່?") => {
  return Swal.fire({
    title: title,
    text: text,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "ລຶບ",
    cancelButtonText: "ຍົກເລີກ",
  });
};

//=======================Notification==============================

const notifySuccess = (message) => {
  toast.success(message);
};

const notifyError = (message) => {
  toast.error(message);
};

const notifyInfo = (message) => {
  toast.info(message);
};

const notifyWarning = (message) => {
  toast.warning(message);
};


export {
  alertSuccess,
  alertError,
  alertConfirm,
  notifySuccess,
  notifyError,
  notifyInfo,
  notifyWarning
};
