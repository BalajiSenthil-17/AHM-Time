import React, { useState, useCallback } from "react";
import { sp } from "@pnp/sp/presets/all";
import { ApiContext } from "./ApiContext";

function Store({ children }) {
  // Employee Details
  const [employeeForm, setEmployeeForm] = useState({
    RequestDate: "",
    EmployeeName: "",
    EmployeePRN: "",
    EmploymentDepartment: "",
    EmploymentCostCentre: "",
    RequestType: "Excuse",
  });

  // Excuse Details
  const [excuseDetails, setExcuseDetails] = useState({
    excuseDate: "",
    fromTime: "",
    toTime: "",
    reason: "",
  });

  // Fingerprint Update Details
  const [fingerprintDetails, setFingerprintDetails] = useState({
    missingFrom: "",
    missingTo: "",
    shift: "",
    updateType: "",
    reason: "",
    actualArrival: "",
    actualDeparture: "",
  });

  // Supervisor Details
  const [supervisorDetails, setSupervisorDetails] = useState({
    supervisor: null,
    supervisorPRN: "",
  });

  // Declaration
  const [declarationChecked, setDeclarationChecked] = useState(false);

  // Handlers for each section
  const handleEmployeeChange = (e) => {
    const { name, value } = e.target;
    setEmployeeForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRequestTypeChange = (e) => {
    setEmployeeForm((prev) => ({
      ...prev,
      RequestType: e.target.value,
    }));
    setDeclarationChecked(false);
  };

  const handleExcuseDetailsChange = (data) => setExcuseDetails(data);
  const handleFingerprintDetailsChange = (data) => setFingerprintDetails(data);
  const handleSupervisorDetailsChange = (data) => setSupervisorDetails(data);
  const handleDeclarationChange = (e) => setDeclarationChecked(e.target.checked);

  // Submit handlers
  const submitEmployeedetailsForm = useCallback(async (formData) => {
    try {
      await sp.web.lists.getByTitle("EmployeeDetails").items.add(formData);
      return { success: true };
    } catch (error) {
      return { success: false, error };
    }
  }, []);

  const submitExcuseDetailsForm = useCallback(async (formData) => {
    try {
      await sp.web.lists.getByTitle("ExcuseDetails").items.add(formData);
      return { success: true };
    } catch (error) {
      return { success: false, error };
    }
  }, []);

  const submitFingerprintUpdateForm = useCallback(async (formData) => {
    try {
      await sp.web.lists.getByTitle("FingerprintUpdateDetails").items.add(formData);
      return { success: true };
    } catch (error) {
      return { success: false, error };
    }
  }, []);

  const submitSupervisorForm = useCallback(async (formData) => {
    try {
      await sp.web.lists.getByTitle("SupervisorDetails").items.add(formData);
      return { success: true };
    } catch (error) {
      return { success: false, error };
    }
  }, []);

  // Main submit
  const handleMainSubmit = async (e) => {
    e.preventDefault();
    const empResult = await submitEmployeedetailsForm(employeeForm);
    if (!empResult.success) {
      alert("Failed to submit Employee Details");
      return;
    }
    if (employeeForm.RequestType === "Excuse") {
      const excuseResult = await submitExcuseDetailsForm(excuseDetails);
      if (!excuseResult.success) {
        alert("Failed to submit Excuse Details");
        return;
      }
    } else {
      const fpResult = await submitFingerprintUpdateForm(fingerprintDetails);
      if (!fpResult.success) {
        alert("Failed to submit Fingerprint Update Details");
        return;
      }
    }
    const supResult = await submitSupervisorForm(supervisorDetails);
    if (!supResult.success) {
      alert("Failed to submit Supervisor Details");
      return;
    }
    alert("All details submitted successfully!");
    // Reset all forms
    setEmployeeForm({
      RequestDate: "",
      EmployeeName: "",
      EmployeePRN: "",
      EmploymentDepartment: "",
      EmploymentCostCentre: "",
      RequestType: "Excuse",
    });
    setExcuseDetails({
      excuseDate: "",
      fromTime: "",
      toTime: "",
      reason: "",
    });
    setFingerprintDetails({
      missingFrom: "",
      missingTo: "",
      shift: "",
      updateType: "",
      reason: "",
      actualArrival: "",
      actualDeparture: "",
    });
    setSupervisorDetails({
      supervisor: null,
      supervisorPRN: "",
    });
    setDeclarationChecked(false);
  };

  return (
    <ApiContext.Provider
      value={{
        employeeForm,
        handleEmployeeChange,
        handleRequestTypeChange,
        excuseDetails,
        handleExcuseDetailsChange,
        fingerprintDetails,
        handleFingerprintDetailsChange,
        supervisorDetails,
        handleSupervisorDetailsChange,
        declarationChecked,
        handleDeclarationChange,
        handleMainSubmit,
      }}
    >
      {children}
    </ApiContext.Provider>
  );
}

export default Store;