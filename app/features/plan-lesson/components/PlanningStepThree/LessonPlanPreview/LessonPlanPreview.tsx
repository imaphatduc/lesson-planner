import { Fragment, use, useEffect, useMemo, useRef, useState } from "react";

import { jsPDF } from "jspdf";

//

import { LessonContext, MyLessonContext } from "~/contexts";

import { XButton } from "~/adapters/components";

import { lessonMetadataMap } from "~/utils/lib";

//

import type { PaginatedData, RowsData } from "../../../types";

import {
  derivedLessonPlanPreviewPdfConstants,
  lessonPlanPreviewPdfConstants,
} from "../../../lib";

import LessonPlanHeading from "../LessonPlanHeading";
import { LessonPlanObjectivesView } from "../LessonPlanObjectivesView";
import { LessonPlanProceduresView } from "../LessonPlanProceduresView";
import LessonPlanPreviewProceduresTableView from "./LessonPlanPreviewProceduresTableView";

const LessonPlanPreview = () => {
  const { lessonService } = use(MyLessonContext);

  const { isPreviewingLesson, lesson, toggleLessonPreview } =
    use(LessonContext);

  const lessonLabel = lessonService.getLessonLabel(lessonMetadataMap, lesson);

  const pdfRef = useRef<HTMLDivElement>(null);

  const headingRef = useRef<HTMLDivElement>(null);

  const objectivesRef = useRef<HTMLDivElement>(null);

  const previewingTableRef = useRef<HTMLTableElement>(null);

  const getTableData = () => {
    if (!previewingTableRef.current) return [];

    const rows = Array.from(
      previewingTableRef.current.getElementsByTagName("tr")
    ).slice(1);

    let rowspanTracker = 0;

    const data: RowsData[] = rows.map((row) => {
      const cells = Array.from(row.getElementsByTagName("td"));

      let rowData = new Array<string>(3).fill("");

      rowData[0] = rowspanTracker > 0 ? "" : cells.shift()?.innerHTML || "";

      rowspanTracker = Math.max(0, rowspanTracker - 1);

      const cellsInRow = row.getElementsByTagName("td");
      if (cellsInRow.length === 3) {
        const firstCell = row.getElementsByTagName("td")[0];
        rowspanTracker =
          parseInt(firstCell.getAttribute("rowspan") || "1", 10) - 1;
      }

      cells.forEach((cell, index) => {
        rowData[index + 1] = cell.innerHTML;
      });

      return {
        className: row.className,
        height: row.getBoundingClientRect().height,
        cells: rowData,
      };
    });

    return data;
  };

  const paginateByHeight = (data: RowsData[], pageHeight: number) => {
    const theadElement = previewingTableRef.current?.querySelector("thead");

    if (headingRef.current && objectivesRef.current && theadElement) {
      let pages: PaginatedData[] = [];
      let currentPage: PaginatedData = [];
      let currentHeight =
        headingRef.current.clientHeight +
        objectivesRef.current.clientHeight +
        theadElement.clientHeight;

      data.forEach((row) => {
        if (currentHeight + row.height > pageHeight && currentPage.length > 0) {
          pages.push(currentPage);
          currentPage = [];
          currentHeight = theadElement.clientHeight;
        }
        currentPage.push(row);
        currentHeight += row.height;
      });

      if (currentPage.length > 0) pages.push(currentPage);

      return pages;
    }

    return [];
  };

  const dataRef = useRef<RowsData[]>([]);

  const [data, setData] = useState<RowsData[]>([]);

  useEffect(() => {
    if (!dataRef.current.length) {
      // Fetch only once
      dataRef.current = getTableData();
      setData(dataRef.current);
    }
  }, [isPreviewingLesson]);

  const paginatedData = useMemo(
    () =>
      paginateByHeight(
        dataRef.current,
        derivedLessonPlanPreviewPdfConstants.MAX_PAGE_HEIGHT_PX -
          derivedLessonPlanPreviewPdfConstants.PAGE_PADDING_PX -
          lessonPlanPreviewPdfConstants.HEADING_MARGINB_PX -
          lessonPlanPreviewPdfConstants.OBJECTIVES_MARGINB_PX
      ),
    [data, derivedLessonPlanPreviewPdfConstants.MAX_PAGE_HEIGHT_PX]
  );

  const [exporting, setExporting] = useState(false);

  const handleExportPDF = async () => {
    setExporting(true);
    if (pdfRef.current) {
      const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      doc.setFont("EBGaramond", "normal");
      doc.setFont("EBGaramond", "bold");
      doc.setFont("EBGaramond", "italic");
      doc.setFont("EBGaramond", "bolditalic");

      doc.html(pdfRef.current!, {
        callback: async (pdf) => {
          await pdf.save(`${lessonLabel}.pdf`, { returnPromise: true });
          setExporting(false);
        },
        width: lessonPlanPreviewPdfConstants.A4_PAGE_WIDTH_MM,
        windowWidth:
          lessonPlanPreviewPdfConstants.A4_PAGE_WIDTH_MM /
          lessonPlanPreviewPdfConstants.MM_PER_PX,
      });
    }
  };

  return (
    <div className="preview-light fixed top-4 left-4 bottom-4 right-4 z-20 rounded-md bg-neutral-200 text-black overflow-auto flex flex-col items-center">
      <XButton
        onClick={() => toggleLessonPreview()}
        style={{
          position: "fixed",
          zIndex: 50,
          top: 45,
          right: 60,
          width: 20,
          height: 20,
        }}
      />

      <div className="sticky top-0 z-30 w-full bg-neutral-200 flex justify-center items-center">
        <button
          disabled={exporting}
          className="my-5 p-2 text-white bg-teal-700 rounded-sm hover:bg-teal-800 cursor-pointer transition"
          onClick={handleExportPDF}
        >
          Export PDF
        </button>
      </div>

      <div ref={pdfRef} className="font-[EBGaramond-Regular] text-lg">
        <div className="a4-print">
          <LessonPlanHeading ref={headingRef} />
          <LessonPlanObjectivesView ref={objectivesRef} />
          {paginatedData.length > 0 && (
            <LessonPlanPreviewProceduresTableView page={paginatedData[0]} />
          )}
        </div>

        {!exporting && <div className="page-separator mb-5"></div>}

        {paginatedData.length > 1 &&
          paginatedData.slice(1).map((page, pageIndex) => (
            <Fragment key={pageIndex}>
              <div className="a4-print">
                <LessonPlanPreviewProceduresTableView page={page} />
              </div>
              {!exporting && <div className="page-separator mb-5"></div>}
            </Fragment>
          ))}
      </div>

      <div className="mb-5">End of isPreviewingLesson</div>

      {data.length === 0 && (
        <div className="a4-print opacity-0 font-[EBGaramond-Regular] text-lg">
          <LessonPlanProceduresView ref={previewingTableRef} />
        </div>
      )}
    </div>
  );
};

export default LessonPlanPreview;
