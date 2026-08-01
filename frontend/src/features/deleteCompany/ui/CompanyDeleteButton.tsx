import DeleteButton from "@/shared/ui/deleteButton";

import useDeleteCompany from "../model/useDeleteCompany";

const CompanyDeleteButton = () => {
  const { onClick } = useDeleteCompany();

  return <DeleteButton onClick={onClick} />;
};

export default CompanyDeleteButton;
