import type { PaginatedData } from "../../../types";

import { LessonPlanProceduresColumnTemplate } from "../LessonPlanProceduresView";

interface Props {
  page: PaginatedData;
}

const LessonPlanPreviewProceduresTableView = ({ page }: Props) => {
  return (
    <div className="border">
      <table border={1} width="100%">
        <LessonPlanProceduresColumnTemplate />

        <tbody>
          {page.map((row, rowIndex) => (
            <tr key={rowIndex} className={row.className}>
              {row.cells.map((cell, colIndex) => (
                <td
                  className="prose align-top p-2"
                  key={colIndex}
                  dangerouslySetInnerHTML={{
                    __html: cell,
                  }}
                />
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LessonPlanPreviewProceduresTableView;
