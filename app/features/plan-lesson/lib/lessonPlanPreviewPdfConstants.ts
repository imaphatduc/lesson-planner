// prettier-ignore
export const lessonPlanPreviewPdfConstants = {
  HEADING_MARGINB_PX: 5 * 5,                            // tailwind pb-5
  OBJECTIVES_MARGINB_PX: 5 * 3,                         // tailwind mb-3
  A4_PAGE_WIDTH_MM: 210,                                // A4 page height in mm
  A4_PAGE_HEIGHT_MM: 297,                               // A4 page height in mm
  MM_PER_PX: 0.264583,                                  // Convert px to mm (1px ≈ 0.264583mm)
};

// prettier-ignore
export const derivedLessonPlanPreviewPdfConstants = {
  MAX_PAGE_HEIGHT_PX:                                                     // Max A4 page height in pixels
    lessonPlanPreviewPdfConstants.A4_PAGE_HEIGHT_MM /
    lessonPlanPreviewPdfConstants.MM_PER_PX, 

  PAGE_PADDING_PX: (2 * 10) / lessonPlanPreviewPdfConstants.MM_PER_PX,
};
