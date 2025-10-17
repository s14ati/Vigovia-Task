import React from "react";
import InfoTable from "./InfoTable";

const ModernScopeOfServices = ({ services }) => {
  const items = [
    ...services.inclusions.map((item) => ({
      type: "inclusions",
      detail: item,
    })),
    ...services.exclusions.map((item) => ({
      type: "exclusions",
      detail: item,
    })),
  ];

  return (
    <InfoTable
      title="Scope of Services"
      headers={["Type", "Details"]}
      items={items}
      dataKeys={["type", "detail"]}
    />
  );
};

export default ModernScopeOfServices;
