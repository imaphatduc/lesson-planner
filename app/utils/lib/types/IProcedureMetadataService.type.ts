import type {
  ProcedureMetadataMapInterface,
  StageGroupMetadataMapInterface,
  StageMetadataMapInterface,
} from "~/models";

import type { ProcedureMetadataService } from "~/services";

export type IProcedureMetadataService = ProcedureMetadataService<
  StageGroupMetadataMapInterface,
  StageMetadataMapInterface<StageGroupMetadataMapInterface>,
  ProcedureMetadataMapInterface<
    StageGroupMetadataMapInterface,
    StageMetadataMapInterface<StageGroupMetadataMapInterface>
  >
>;
