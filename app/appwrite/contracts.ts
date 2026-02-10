import { Query } from "appwrite";
import { appwriteConfig, database } from "./client";
import type { ContractDocument, getAllContratctsResponse } from "..";

export const getAllContratcts = async (
  limit: number,
  offset: number,
): Promise<getAllContratctsResponse> => {
  try {
    const { documents: allContracts, total } = await database.listDocuments(
      appwriteConfig.databaseId,
      appwriteConfig.contractsCollection,
      [Query.limit(limit), Query.offset(offset)],
    );

    if (total === 0) return { allContracts: [], total };

    return {
      allContracts: allContracts as unknown as ContractDocument[],
      total,
    };
  } catch (e) {
    console.error("Error fetching contracts", e);
    return { allContracts: [], total: 0 };
  }
};

export const getContractById = async (contractId: string) => {
  const contract = await database.getDocument(
    appwriteConfig.databaseId,
    appwriteConfig.contractsCollection,
    contractId,
  );
  if (!contract.$id) {
    console.log("Contract not found");
  }

  return contract;
};
