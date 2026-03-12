import Organization from "./organization.model";

export const getOrganizationService = async (organizationId: string) => {
  const organization = await Organization.findById(organizationId);

  if (!organization) {
    throw new Error("Organization not found");
  }

  return organization;
};

export const updateOrganizationService = async (
  organizationId: string,
  data: any,
) => {
  const updatedOrganization = await Organization.findByIdAndUpdate(
    organizationId,
    data,
    {
      new: true, // return updated document
      runValidators: true,
    },
  );

  if (!updatedOrganization) {
    throw new Error("Organization not found");
  }

  return updatedOrganization;
};
