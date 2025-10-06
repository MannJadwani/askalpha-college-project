import { toast } from "react-toastify";

export function notifyError(message, error) {
  if (error) {
    // Log both the user-facing message and the underlying error for debugging
    console.error("[ToastError]", message, error);
  } else {
    console.error("[ToastError]", message);
  }
  toast.error(message);
}

export function notifySuccess(message) {
  console.log("[ToastSuccess]", message);
  toast.success(message);
}




