import * as yup from "yup";

export const fundWalletSchema = yup.object().shape({
  amount: yup.number().required("Amount is required").min(0, "Amount cannot be 0"),
});
