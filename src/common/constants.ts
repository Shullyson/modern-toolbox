const trimTrailingSlash = (value?: string): string =>
  value ? value.replace(/\/$/, "") : "";

const combineUrl = (base: string, path?: string): string => {
  const sanitizedPath = (path ?? "").replace(/^\//, "");
  if (!base) return sanitizedPath ? `/${sanitizedPath}` : "";
  return sanitizedPath
    ? `${trimTrailingSlash(base)}/${sanitizedPath}`
    : trimTrailingSlash(base);
};

export const TENANT = trimTrailingSlash(process.env.TENANT ?? "");

const tenantSegments = TENANT ? TENANT.split("/").slice(-2).join("/") : "";
export const REL_URL = tenantSegments
  ? `/${tenantSegments.replace(/^\//, "")}`
  : "";

export const COMPANIES_TERM_STORE_ID = process.env.COMPANIES_TERM_STORE_ID ?? "";

const relativeXmlLibraryPath = process.env.RELATIVE_XML_LIBRARY_PATH ?? "timesheetsXML";
export const REL_XML_LIBRARY = combineUrl(REL_URL, relativeXmlLibraryPath);

const documentLibraryPath = process.env.PROJECT_DOCUMENT_LIBRARY_PATH ?? "ProjectDocuments";
const signedLibraryPath = process.env.PROJECT_SIGNED_LIBRARY_PATH ?? "ProjectSigned";
const signOffLibraryPath = process.env.PROJECT_SIGN_OFF_LIBRARY_PATH ?? "ProjectSignOff";
const invoicesLibraryPath = process.env.PROJECT_INVOICES_LIBRARY_PATH ?? "ProjectInvoices";

export const DOC_LIBRARY = combineUrl(TENANT, documentLibraryPath);
export const SINGED_DOC_LIBRARY = combineUrl(TENANT, signedLibraryPath);
export const SIGN_OFF_DOC_LIBRARY = combineUrl(TENANT, signOffLibraryPath);
export const INVOICES_LIBRARY = combineUrl(TENANT, invoicesLibraryPath);

export const REL_DOC_LIBRARY = combineUrl(REL_URL, documentLibraryPath);
export const REL_SINGED_DOC_LIBRARY = combineUrl(REL_URL, signedLibraryPath);
export const REL_SIGN_OFF_DOC_LIBRARY = combineUrl(REL_URL, signOffLibraryPath);

const projectTemplatePath = process.env.PROJECT_TEMPLATE_PATH ?? "Templates/Project-template.xlsx";
const preStudyTemplatePath = process.env.PRE_STUDY_TEMPLATE_PATH ?? "Templates/Pre-Study-Template.pptx";
const primarySignOffTemplatePath = process.env.PRIMARY_SIGN_OFF_TEMPLATE_PATH ?? "Templates/Project-Sign-Off-Primary.docx";
const secondarySignOffTemplatePath = process.env.SECONDARY_SIGN_OFF_TEMPLATE_PATH ?? "Templates/Project-Sign-Off-Secondary.docx";

export const PROJECT_TEMPLATE = combineUrl(TENANT, projectTemplatePath);
export const PRE_STUDY = combineUrl(TENANT, preStudyTemplatePath);
export const GIT_SIGN_OFF_TEMPLATE = combineUrl(TENANT, primarySignOffTemplatePath);
export const DWS_SIGN_OFF_TEMPLATE = combineUrl(TENANT, secondarySignOffTemplatePath);

const projectListName = process.env.PROJECT_LIST_NAME ?? "Projects";
export const LIST_EDIT = (id: number): string =>
  `${combineUrl(TENANT, `/Lists/${projectListName}/EditForm.aspx`)}?ID=${id}`;

export const WOPIFRAME = (docId: string): string =>
  combineUrl(
    TENANT,
    `/_layouts/15/WopiFrame.aspx?sourcedoc={${docId}}&action=default`
  );

export const DOWNLOAD = (url: string): string =>
  combineUrl(TENANT, `/_layouts/15/download.aspx?SourceUrl=${url}`);

export const DEFAULT_CUSTOMER_CODE = process.env.DEFAULT_CUSTOMER_CODE ?? "";
export const DEFAULT_COMPANY_LABEL = process.env.DEFAULT_COMPANY_LABEL ?? "";

export const PAGE_SIZE = Number(process.env.PAGE_SIZE ?? "50");