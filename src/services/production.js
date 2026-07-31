import api from "@/lib/axios";
import { API } from "@/constants/api";

export async function getAssemblyShift(station) {
  const payload = {
    tenant_id: "TENANT-001",
    device_id: "01@xoom",
    station,
  };

  const response = await api.post(API.ASSEMBLY_SHIFT, payload);

  console.log(response.data)

  return response.data;
}