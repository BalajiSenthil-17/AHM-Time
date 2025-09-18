import React, { useContext } from "react";
import Store from "./contexts/Store";
import EmployeeDetails from "./Employeedetails/EmployeeDetails";
import ExcuseDetails from "./ExcuseDetails/Excusedetails";
import SupervisorDetails from "./SupervisorDetails/SupervisorDetails";
import FingerprintUpdateDetails from "./FingerprintUpdateDetails/FingerprintUpdateDetails";
import HeaderSection from "./HeaderSection/HeaderSection";
import EmployeeDeclaration from "./EmployeeDeclaration/EmployeeDeclaration";
import { ApiContext } from "./contexts/ApiContext"
import { Box, Button } from "@mui/material";

const AhMform = (props) => {
  return (
    <Store mainSiteUrl={props.mainSiteUrl}>
      <Box sx={{ width: "100%", minHeight: "100vh", bgcolor: "#f5f5f5", overflowX: "auto" }}>
        <HeaderSection />
        <FormSections />
      </Box>
    </Store>
  );
};

const FormSections = () => {
  const {
    employeeForm,
    excuseDetails,
    fingerprintDetails,
    supervisorDetails,
    declarationChecked,
    handleDeclarationChange,
    handleMainSubmit,
  } = useContext(ApiContext);

  return (
    <form onSubmit={handleMainSubmit}>
      <Box sx={{ width: "100%", px: 4 }}>
        <EmployeeDetails />
        {employeeForm.RequestType === "Excuse" && <ExcuseDetails />}
        {employeeForm.RequestType === "Missing In/Out Time" && <FingerprintUpdateDetails />}
        <SupervisorDetails />
        {employeeForm.RequestType === "Missing In/Out Time" && (
          <EmployeeDeclaration
            checked={declarationChecked}
            onChange={handleDeclarationChange}
          />
        )}
        <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
          <Button
            type="submit"
            variant="contained"
            disabled={
              employeeForm.RequestType === "Missing In/Out Time" && !declarationChecked
            }
            sx={{
              bgcolor: "rgb(48,107,8)",
              color: "#fff",
              borderRadius: 2,
              px: 4,
              py: 1.2,
              fontWeight: 600,
              "&:hover": {
                bgcolor: "#fff",
                color: "rgb(48,107,8)",
                border: "2px solid rgb(48,107,8)",
              },
            }}
          >
            Submit
          </Button>
        </Box>
      </Box>
    </form>
  );
};

export default AhMform;