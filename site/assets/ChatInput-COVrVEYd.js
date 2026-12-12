import{j as a}from"./iframe-DdmS-fNz.js";import{a as T,b as S,c as x,d as C,e as p}from"./AIComposer-DzQxReB0.js";import"./ConversationWorkspace-C9_npXH_.js";import{C as A}from"./ChatInputWithAttachment-D_t9o2ge.js";import{F as I}from"./file-upload-BPGYcU7L.js";import{u as P,a as _,r as F,v as j,q as z,W as y,w as M}from"./store-DTojTlIH.js";import{u as R}from"./use-current-module-BGWL9O64.js";import{u as N}from"./use-route-formula-CqtDLiVB.js";import{u as E}from"./use-permissions-Dt_WvaFV.js";import{u as d}from"./useTranslation-CgFcuHSU.js";import{s as L}from"./aiAssistant.selectors-kx-L3dSa.js";function U(){const{t:e}=d("assistant");return a.jsx(I,{asChild:!0,children:a.jsx(p,{kind:"attachment",label:e("chatInput.tooltips.attachFiles")})})}function B({onClick:e,icon:t,disabled:n,tooltipText:r}){const{t:s}=d("assistant");return a.jsx(p,{kind:"context",label:r||s("chatInput.tooltips.attachContext"),onClick:e,icon:t,disabled:n})}function D({onClick:e,showPromptSuggestions:t}){const{t:n}=d("assistant");return a.jsx(p,{kind:"suggestions",label:n("chatInput.tooltips.examples"),onClick:e,active:t})}function W({appearance:e="ai"}){const t=P(),n=_(L),{canCreate:r}=E(),{isFormula:s}=R(),l=N(),{t:o}=d("assistant");return a.jsx(x,{appearance:e,value:n||"",label:o("chatInput.tooltips.selectAgent"),placeholder:o("chatInput.selectAgentPlaceholder"),selectedLabel:n?j[n]:void 0,groupLabel:o("chatInput.agentsLabel"),options:F(s).map(i=>({value:i.scope,label:i.label,icon:a.jsx(i.icon,{}),disabled:i.scope===y.enum.ideas_generation_agent&&!r})),onValueChange:i=>{const u=i;t(z(u)),u===y.enum.regulatory_agent&&l&&t(M({scope:u,attachment:{id:l.id,name:l.name,type:"formula"}}))}})}function G(e){return a.jsx(C,{...e})}function V({upload:e,focusRequest:t,contextFormulaId:n,value:r,attachedContent:s,onAttachedContentChange:l,onValueChange:o,onSubmit:i,handleClick:u,onShowPromptGuide:f,promptGuideLabel:h,placeholder:v,leftActions:b,rightActions:w,isLoading:q=!1,isPending:k=!1,disabled:m=!1,actionsDisabled:g=m&&!k}){const{t:c}=d("assistant");return a.jsxs(T,{disabled:m,actionsDisabled:g,children:[a.jsx(A,{upload:e,focusRequest:t,contextFormulaId:n,value:r,onValueChange:o,onSubmit:i,placeholder:v||c("chatInput.placeholder"),handleClick:u,externalAttachedContent:s,onAttachedContentChange:l,leftActions:b,rightActions:w,isLoading:q,disabled:m,actionsDisabled:g}),a.jsx(S,{guideLabel:h||c("chatInput.promptGuideLabel"),onGuideClick:f,children:c("chatInput.disclaimer")})]})}U.__docgenInfo={description:"",methods:[],displayName:"FileUploadAction"};B.__docgenInfo={description:"",methods:[],displayName:"GlobalSearchAction",props:{onClick:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},disabled:{required:!1,tsType:{name:"boolean"},description:""},icon:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},tooltipText:{required:!1,tsType:{name:"string"},description:""}}};D.__docgenInfo={description:"",methods:[],displayName:"PromptSuggestionsAction",props:{onClick:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},showPromptSuggestions:{required:!0,tsType:{name:"boolean"},description:""}}};W.__docgenInfo={description:"",methods:[],displayName:"ScopeChangeAction",props:{appearance:{required:!1,tsType:{name:"union",raw:'"ai" | "ai-workspace"',elements:[{name:"literal",value:'"ai"'},{name:"literal",value:'"ai-workspace"'}]},description:"",defaultValue:{value:'"ai"',computed:!1}}}};G.__docgenInfo={description:"",methods:[],displayName:"SubmitAction",props:{onSubmit:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},disabled:{required:!1,tsType:{name:"boolean"},description:""},isPending:{required:!1,tsType:{name:"boolean"},description:""},isSubmitting:{required:!1,tsType:{name:"boolean"},description:""},onCancel:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},labels:{required:!1,tsType:{name:"signature",type:"object",raw:"{ send?: string; stop?: string; waiting?: string }",signature:{properties:[{key:"send",value:{name:"string",required:!1}},{key:"stop",value:{name:"string",required:!1}},{key:"waiting",value:{name:"string",required:!1}}]}},description:""},fill:{required:!1,tsType:{name:"union",raw:'"solid" | "gradient"',elements:[{name:"literal",value:'"solid"'},{name:"literal",value:'"gradient"'}]},description:""},iconSize:{required:!1,tsType:{name:"union",raw:'"default" | "medium" | "large"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"medium"'},{name:"literal",value:'"large"'}]},description:""}}};V.__docgenInfo={description:"",methods:[],displayName:"ChatInput",props:{focusRequest:{required:!1,tsType:{name:"number"},description:""},contextFormulaId:{required:!1,tsType:{name:"string"},description:""},upload:{required:!0,tsType:{name:"unknown"},description:""},showPromptGuide:{required:!1,tsType:{name:"boolean"},description:""},onShowPromptGuide:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},promptGuideLabel:{required:!1,tsType:{name:"string"},description:""},placeholder:{required:!1,tsType:{name:"string"},description:""},value:{required:!0,tsType:{name:"string"},description:""},hasConversation:{required:!1,tsType:{name:"boolean"},description:""},attachedContent:{required:!1,tsType:{name:"Array",elements:[{name:"union",raw:`| Partial<File & { id: string }>
| (Partial<ReferenceEntity> & { noteFileBytes?: number })
| Partial<ContextOption>
| UploadedFileAttachment`,elements:[{name:"Partial",elements:[{name:"intersection",raw:"File & { id: string }",elements:[{name:"File"},{name:"signature",type:"object",raw:"{ id: string }",signature:{properties:[{key:"id",value:{name:"string",required:!0}}]}}]}],raw:"Partial<File & { id: string }>"},{name:"unknown"},{name:"Partial",elements:[{name:"signature",type:"object",raw:`{
  optionType?: "select";
  name: string;
  label?: string;
  description?: string;
  values: Array<{ value: string; label: string }>;
  scope?: WebSocketScope;
  id?: string;
  type?: "region" | "productCategory" | "quickFeedback" | string;
  allowEmpty?: boolean;
  allowMultiple?: boolean;
  allowMultipleLimit?: number | null;
}`,signature:{properties:[{key:"optionType",value:{name:"literal",value:'"select"',required:!1}},{key:"name",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!1}},{key:"description",value:{name:"string",required:!1}},{key:"values",value:{name:"Array",elements:[{name:"signature",type:"object",raw:"{ value: string; label: string }",signature:{properties:[{key:"value",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!0}}]}}],raw:"Array<{ value: string; label: string }>",required:!0}},{key:"scope",value:{name:"z.infer",elements:[{name:"WebSocketScopeSchema"}],raw:"z.infer<typeof WebSocketScopeSchema>",required:!1}},{key:"id",value:{name:"string",required:!1}},{key:"type",value:{name:"union",raw:'"region" | "productCategory" | "quickFeedback" | string',elements:[{name:"literal",value:'"region"'},{name:"literal",value:'"productCategory"'},{name:"literal",value:'"quickFeedback"'},{name:"string"}],required:!1}},{key:"allowEmpty",value:{name:"boolean",required:!1}},{key:"allowMultiple",value:{name:"boolean",required:!1}},{key:"allowMultipleLimit",value:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}],required:!1}}]}}],raw:"Partial<ContextOption>"},{name:"signature",type:"object",raw:`{
  attachmentKind: "uploaded_file";
  id: string;
  fileName: string;
  fileExtension: string;
  /**
   * Set once the upload-session flow resolves to \`status: "available"\`, or
   * populated directly when this attachment backs an existing library
   * document selected from Documents. Sent as \`documentId\` in
   * create_interaction.
   */
  documentId?: number;
  /** Set on attachments read back from an interaction; previews the file as it was when sent. */
  snapshotId?: string;
  status: ChatAttachmentUploadStatus;
  /** The library document that already has this file's name, while status is "name_conflict". */
  existingDocumentId?: number;
  /** That library document's own size and type, so using it attaches what it really is, not the picked file. */
  existingSizeBytes?: number;
  existingMimeType?: string;
  /** 0-100 blob PUT progress; meaningful only while status is "uploading". */
  uploadProgress?: number;
  /** Populated when status is "quarantined" or "error" — the backend's failure_reason (free text). */
  errorMessage?: string;
  sizeBytes: number;
  mimeType?: string;
  // Other ChatAttachment arms expose optional name/type and many consumers read
  // them across the whole union without narrowing; declaring them here keeps that
  // access valid. They stay undefined for uploaded files.
  name?: string;
  type?: string;
}`,signature:{properties:[{key:"attachmentKind",value:{name:"literal",value:'"uploaded_file"',required:!0}},{key:"id",value:{name:"string",required:!0}},{key:"fileName",value:{name:"string",required:!0}},{key:"fileExtension",value:{name:"string",required:!0}},{key:"documentId",value:{name:"number",required:!1},description:'Set once the upload-session flow resolves to `status: "available"`, or\npopulated directly when this attachment backs an existing library\ndocument selected from Documents. Sent as `documentId` in\ncreate_interaction.'},{key:"snapshotId",value:{name:"string",required:!1},description:"Set on attachments read back from an interaction; previews the file as it was when sent."},{key:"status",value:{name:"union",raw:`| "uploading"
| "scanning"
| "available"
| "quarantined"
| "error"
/** The library already holds a document with this file's name; the user picks what to do. */
| "name_conflict"`,elements:[{name:"literal",value:'"uploading"'},{name:"literal",value:'"scanning"'},{name:"literal",value:'"available"'},{name:"literal",value:'"quarantined"'},{name:"literal",value:'"error"'},{name:"literal",value:'"name_conflict"'}],required:!0}},{key:"existingDocumentId",value:{name:"number",required:!1},description:`The library document that already has this file's name, while status is "name_conflict".`},{key:"existingSizeBytes",value:{name:"number",required:!1},description:"That library document's own size and type, so using it attaches what it really is, not the picked file."},{key:"existingMimeType",value:{name:"string",required:!1}},{key:"uploadProgress",value:{name:"number",required:!1},description:'0-100 blob PUT progress; meaningful only while status is "uploading".'},{key:"errorMessage",value:{name:"string",required:!1},description:`Populated when status is "quarantined" or "error" — the backend's failure_reason (free text).`},{key:"sizeBytes",value:{name:"number",required:!0}},{key:"mimeType",value:{name:"string",required:!1}},{key:"name",value:{name:"string",required:!1}},{key:"type",value:{name:"string",required:!1}}]}}]}],raw:"ChatAttachment[]"},description:""},onValueChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:""},onSubmit:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},handleClick:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onAttachedContentChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(attachedContent: ChatAttachment[]) => void",signature:{arguments:[{type:{name:"Array",elements:[{name:"union",raw:`| Partial<File & { id: string }>
| (Partial<ReferenceEntity> & { noteFileBytes?: number })
| Partial<ContextOption>
| UploadedFileAttachment`,elements:[{name:"Partial",elements:[{name:"intersection",raw:"File & { id: string }",elements:[{name:"File"},{name:"signature",type:"object",raw:"{ id: string }",signature:{properties:[{key:"id",value:{name:"string",required:!0}}]}}]}],raw:"Partial<File & { id: string }>"},{name:"unknown"},{name:"Partial",elements:[{name:"signature",type:"object",raw:`{
  optionType?: "select";
  name: string;
  label?: string;
  description?: string;
  values: Array<{ value: string; label: string }>;
  scope?: WebSocketScope;
  id?: string;
  type?: "region" | "productCategory" | "quickFeedback" | string;
  allowEmpty?: boolean;
  allowMultiple?: boolean;
  allowMultipleLimit?: number | null;
}`,signature:{properties:[{key:"optionType",value:{name:"literal",value:'"select"',required:!1}},{key:"name",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!1}},{key:"description",value:{name:"string",required:!1}},{key:"values",value:{name:"Array",elements:[{name:"signature",type:"object",raw:"{ value: string; label: string }",signature:{properties:[{key:"value",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!0}}]}}],raw:"Array<{ value: string; label: string }>",required:!0}},{key:"scope",value:{name:"z.infer",elements:[{name:"WebSocketScopeSchema"}],raw:"z.infer<typeof WebSocketScopeSchema>",required:!1}},{key:"id",value:{name:"string",required:!1}},{key:"type",value:{name:"union",raw:'"region" | "productCategory" | "quickFeedback" | string',elements:[{name:"literal",value:'"region"'},{name:"literal",value:'"productCategory"'},{name:"literal",value:'"quickFeedback"'},{name:"string"}],required:!1}},{key:"allowEmpty",value:{name:"boolean",required:!1}},{key:"allowMultiple",value:{name:"boolean",required:!1}},{key:"allowMultipleLimit",value:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}],required:!1}}]}}],raw:"Partial<ContextOption>"},{name:"signature",type:"object",raw:`{
  attachmentKind: "uploaded_file";
  id: string;
  fileName: string;
  fileExtension: string;
  /**
   * Set once the upload-session flow resolves to \`status: "available"\`, or
   * populated directly when this attachment backs an existing library
   * document selected from Documents. Sent as \`documentId\` in
   * create_interaction.
   */
  documentId?: number;
  /** Set on attachments read back from an interaction; previews the file as it was when sent. */
  snapshotId?: string;
  status: ChatAttachmentUploadStatus;
  /** The library document that already has this file's name, while status is "name_conflict". */
  existingDocumentId?: number;
  /** That library document's own size and type, so using it attaches what it really is, not the picked file. */
  existingSizeBytes?: number;
  existingMimeType?: string;
  /** 0-100 blob PUT progress; meaningful only while status is "uploading". */
  uploadProgress?: number;
  /** Populated when status is "quarantined" or "error" — the backend's failure_reason (free text). */
  errorMessage?: string;
  sizeBytes: number;
  mimeType?: string;
  // Other ChatAttachment arms expose optional name/type and many consumers read
  // them across the whole union without narrowing; declaring them here keeps that
  // access valid. They stay undefined for uploaded files.
  name?: string;
  type?: string;
}`,signature:{properties:[{key:"attachmentKind",value:{name:"literal",value:'"uploaded_file"',required:!0}},{key:"id",value:{name:"string",required:!0}},{key:"fileName",value:{name:"string",required:!0}},{key:"fileExtension",value:{name:"string",required:!0}},{key:"documentId",value:{name:"number",required:!1},description:'Set once the upload-session flow resolves to `status: "available"`, or\npopulated directly when this attachment backs an existing library\ndocument selected from Documents. Sent as `documentId` in\ncreate_interaction.'},{key:"snapshotId",value:{name:"string",required:!1},description:"Set on attachments read back from an interaction; previews the file as it was when sent."},{key:"status",value:{name:"union",raw:`| "uploading"
| "scanning"
| "available"
| "quarantined"
| "error"
/** The library already holds a document with this file's name; the user picks what to do. */
| "name_conflict"`,elements:[{name:"literal",value:'"uploading"'},{name:"literal",value:'"scanning"'},{name:"literal",value:'"available"'},{name:"literal",value:'"quarantined"'},{name:"literal",value:'"error"'},{name:"literal",value:'"name_conflict"'}],required:!0}},{key:"existingDocumentId",value:{name:"number",required:!1},description:`The library document that already has this file's name, while status is "name_conflict".`},{key:"existingSizeBytes",value:{name:"number",required:!1},description:"That library document's own size and type, so using it attaches what it really is, not the picked file."},{key:"existingMimeType",value:{name:"string",required:!1}},{key:"uploadProgress",value:{name:"number",required:!1},description:'0-100 blob PUT progress; meaningful only while status is "uploading".'},{key:"errorMessage",value:{name:"string",required:!1},description:`Populated when status is "quarantined" or "error" — the backend's failure_reason (free text).`},{key:"sizeBytes",value:{name:"number",required:!0}},{key:"mimeType",value:{name:"string",required:!1}},{key:"name",value:{name:"string",required:!1}},{key:"type",value:{name:"string",required:!1}}]}}]}],raw:"ChatAttachment[]"},name:"attachedContent"}],return:{name:"void"}}},description:""},leftActions:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},rightActions:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},isLoading:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},isPending:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},onCancel:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},disabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},actionsDisabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"disabled && !isPending",computed:!1}}}};export{V as C,U as F,B as G,D as P,G as S,W as a};
