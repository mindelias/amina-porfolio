import * as yup from "yup";

export const buyPowerResidentSchema = yup.object().shape({
    amount: yup.number().required("Amount is required").min(0, "Amount cannot be 0"),
});

export const buyPowerAdminSchema = yup.object().shape({
    amount: yup.number().required("Amount is required").min(0, "Amount cannot be 0"),
    meterNo: yup.number().required("Meter Number is required").min(0, "Amount cannot be 0"),
});
