import{r as w,j as e}from"./iframe-Sl9476fi.js";import"./AIComposer-BrvPTuWQ.js";import{c as de}from"./ConversationWorkspace-CVN8wBvJ.js";import{C as Q}from"./composed-typography-BRe-pIwg.js";import{c as ce}from"./cn-a2cGjBH1.js";import{a as A,b as M,c as H}from"./message-with-markdown-D2tJKS3B.js";import{T as Y}from"./Typography-CAZ04hh4.js";import{bs as pe,bt as K,bw as ge,cu as X,W as C,bJ as ye,cv as fe,cw as $}from"./store-AQmAVlD_.js";import{g as he,a as we}from"./use-ai-assistant-helpers-DOjDx-P2.js";import{AttachmentPreviewDialog as ke}from"./AttachmentPreviewDialog-Dv1Oe5Zg.js";import{F as ve}from"./FormulaMentionText-B8ydQehY.js";import{u as R}from"./useTranslation-l_eHui49.js";import{C as x}from"./composed-trigger-DM-kEofE.js";import{D as be,a as qe,b as Ie,c as Z}from"./dropdown-menu-DvYa8GDs.js";import{A as xe,b as Se,a as Te}from"./alert-B7VRaepA.js";import{C as _e}from"./clarification-questions-CgWLlODi.js";import{c as je,f as Me,e as Ce,g as Ae}from"./buildNoteSnapshot-Bce9Wf6t.js";import{S as Re}from"./SaveAsNoteDialog-DLfFMuNC.js";import{M as V}from"./MessageFeedback-Crh9Ej0b.js";import{R as Fe}from"./ReplyFollowsSummary-_VchuuXn.js";import{G as Ne}from"./GradientIcon-D4WSJXC5.js";import{R as Pe}from"./RecipePreviewCard-CrZUjDmg.js";import{D as ze}from"./download-D5foGzB1.js";import{N as De}from"./notebook-pen-_WwNPAPK.js";import{S as Ee}from"./sparkle-D00MHFb8.js";import{C as J}from"./copy-LQOLTl1C.js";const We=w.memo(function({appearance:p="default",memberName:n,message:r,messageIndex:S,queryIndex:T}){const{t:k}=R("assistant"),{t:v}=R("documents"),[l,g]=w.useState(null),s=l===null?void 0:r.attachedContent?.[l],f=(r.attachedContent??[]).flatMap((i,u)=>pe(i).map((m,d)=>({attachment:m,index:u,chipKey:`${u}-${d}`}))),b=e.jsxs(e.Fragment,{children:[e.jsxs("div",{"data-user-query-index":T,children:[e.jsx(A,{className:"pf-ai-user-message__root",children:e.jsx(ve,{text:r.content??""})}),e.jsx("div",{className:"pf-ai-user-message__attachments",children:f.map(({attachment:i,index:u,chipKey:m})=>{const d=K(i)&&i.documentId!==void 0,q=he(i);return e.jsx("div",{className:ce("pf-ai-user-message__attachment",d&&"pf-ai-user-message__attachment-interactive"),...d&&{role:"button",tabIndex:0,"aria-label":v("details.previewAttachment",{name:q}),onKeyDown:c=>{(c.key==="Enter"||c.key===" ")&&(c.preventDefault(),g(u))}},onClick:c=>{c.stopPropagation(),d&&g(u)},children:e.jsxs("div",{className:"pf-ai-user-message__attachment-content",children:[we(i),e.jsx(Q,{preset:"ai-user-message__attachment-detail",tone:"muted",variant:"body-compact",className:"pf-ai-user-message__attachment-detail",tooltipIfTruncated:!0,children:q})]})},ge(i)?i.id:`attachment-${S}-${m}`)})}),s&&K(s)&&s.documentId!==void 0&&e.jsx(ke,{open:!0,onOpenChange:i=>!i&&g(null),documentId:s.documentId,snapshotId:s.snapshotId,fileName:s.fileName,fileExtension:s.fileExtension}),r.isCancelled&&e.jsx("div",{className:"pf-ai-user-message__edited-row",children:e.jsx(Q,{preset:"ai-user-message__edited",tone:"muted",variant:"caption",className:"pf-ai-user-message__edited",children:k("chat.requestInterrupted")})})]}),r.timestamp&&e.jsx("div",{className:"pf-ai-user-message__time-row",children:e.jsx(Y,{tone:"muted",variant:"caption",children:X(r.timestamp)})})]});return p==="workspace"?e.jsxs("div",{className:"pf-ai-user-message__workspace",children:[e.jsx("div",{className:"pf-ai-user-message__body",children:b}),n&&e.jsx(de,{name:n})]}):b});We.__docgenInfo={description:"",methods:[],displayName:"UserMessage",props:{appearance:{required:!1,tsType:{name:"union",raw:'"default" | "workspace"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"workspace"'}]},description:"",defaultValue:{value:'"default"',computed:!1}},memberName:{required:!1,tsType:{name:"string"},description:""},message:{required:!0,tsType:{name:"signature",type:"object",raw:`{
  role: "user" | "assistant";
  content: string;
  timestamp?: string;
  context?: Record<string, unknown>;
  attachedContent?: ChatAttachment[];
  data?: WebSocketMessageIncoming["data"];
  id?: string;
  loadedFromHistory?: boolean;
  scope?: WebSocketScope;
  isCancelled?: boolean;
  meta?: {
    attempt?: number | null;
    formulaModifications?: Record<string, unknown> | null;
    excludedIngredients?: Record<string, unknown>[] | null;
    maxAttempts?: number | null;
    llmGeneratedFormulaId?: string | null;
    ideaId?: string | null;
    llmGeneratedIdeaId?: string | null;
    userIdeaId?: string | null;
    interactionId?: string | null;
    relatedEntityId?: string | null;
    clarificationQuestions?: (Record<string, unknown> | string)[] | null;
    durationMs?: number | null;
  };
}`,signature:{properties:[{key:"role",value:{name:"union",raw:'"user" | "assistant"',elements:[{name:"literal",value:'"user"'},{name:"literal",value:'"assistant"'}],required:!0}},{key:"content",value:{name:"string",required:!0}},{key:"timestamp",value:{name:"string",required:!1}},{key:"context",value:{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>",required:!1}},{key:"attachedContent",value:{name:"Array",elements:[{name:"union",raw:`| Partial<File & { id: string }>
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
| "name_conflict"`,elements:[{name:"literal",value:'"uploading"'},{name:"literal",value:'"scanning"'},{name:"literal",value:'"available"'},{name:"literal",value:'"quarantined"'},{name:"literal",value:'"error"'},{name:"literal",value:'"name_conflict"'}],required:!0}},{key:"existingDocumentId",value:{name:"number",required:!1},description:`The library document that already has this file's name, while status is "name_conflict".`},{key:"existingSizeBytes",value:{name:"number",required:!1},description:"That library document's own size and type, so using it attaches what it really is, not the picked file."},{key:"existingMimeType",value:{name:"string",required:!1}},{key:"uploadProgress",value:{name:"number",required:!1},description:'0-100 blob PUT progress; meaningful only while status is "uploading".'},{key:"errorMessage",value:{name:"string",required:!1},description:`Populated when status is "quarantined" or "error" — the backend's failure_reason (free text).`},{key:"sizeBytes",value:{name:"number",required:!0}},{key:"mimeType",value:{name:"string",required:!1}},{key:"name",value:{name:"string",required:!1}},{key:"type",value:{name:"string",required:!1}}]}}]}],raw:"ChatAttachment[]",required:!1}},{key:"data",value:{name:'z.infer["data"]',raw:'WebSocketMessageIncoming["data"]',required:!1}},{key:"id",value:{name:"string",required:!1}},{key:"loadedFromHistory",value:{name:"boolean",required:!1}},{key:"scope",value:{name:"z.infer",elements:[{name:"WebSocketScopeSchema"}],raw:"z.infer<typeof WebSocketScopeSchema>",required:!1}},{key:"isCancelled",value:{name:"boolean",required:!1}},{key:"meta",value:{name:"signature",type:"object",raw:`{
  attempt?: number | null;
  formulaModifications?: Record<string, unknown> | null;
  excludedIngredients?: Record<string, unknown>[] | null;
  maxAttempts?: number | null;
  llmGeneratedFormulaId?: string | null;
  ideaId?: string | null;
  llmGeneratedIdeaId?: string | null;
  userIdeaId?: string | null;
  interactionId?: string | null;
  relatedEntityId?: string | null;
  clarificationQuestions?: (Record<string, unknown> | string)[] | null;
  durationMs?: number | null;
}`,signature:{properties:[{key:"attempt",value:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}],required:!1}},{key:"formulaModifications",value:{name:"union",raw:"Record<string, unknown> | null",elements:[{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>"},{name:"null"}],required:!1}},{key:"excludedIngredients",value:{name:"union",raw:"Record<string, unknown>[] | null",elements:[{name:"Array",elements:[{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>"}],raw:"Record<string, unknown>[]"},{name:"null"}],required:!1}},{key:"maxAttempts",value:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}],required:!1}},{key:"llmGeneratedFormulaId",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!1}},{key:"ideaId",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!1}},{key:"llmGeneratedIdeaId",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!1}},{key:"userIdeaId",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!1}},{key:"interactionId",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!1}},{key:"relatedEntityId",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!1}},{key:"clarificationQuestions",value:{name:"union",raw:"(Record<string, unknown> | string)[] | null",elements:[{name:"Array",elements:[{name:"unknown"}],raw:"(Record<string, unknown> | string)[]"},{name:"null"}],required:!1}},{key:"durationMs",value:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}],required:!1}}]},required:!1}}]}},description:""},messageIndex:{required:!0,tsType:{name:"number"},description:""},queryIndex:{required:!0,tsType:{name:"number"},description:`Position of this query in the thread, for the query navigator. It anchors
the jump target and the pulse highlight, so it sits on the prompt itself
rather than the outer wrapper — otherwise the highlight would also tint
the timestamp below and read as one oversized bubble (SCRM-8862).`}}};const Ge=w.memo(function({appearance:p="default",message:n,lastAssistantMessage:r,displayedText:S,lastMessageRef:T,llmGeneratedIdea:k,selectedIdea:v,assistantScope:l,onFollowUpClick:g,isStreamingComplete:s,llmGeneratedFormula:f,showLlmGeneratedFormula:b,onPreviewRecipe:i,conversationTitle:u,conversationId:m,userQuery:d,relatedEntityId:q,currentFormulaProject:c}){const{t:a}=R("assistant"),I=r?.data?.timestamp,ne=I?.includes("Z")?I:`${I}Z`,F=I?new Date(ne):null,ae=F?new Date().getTime()-F.getTime()<1e4:!1,_=n.meta?.llmGeneratedIdeaId&&n.scope===C.enum.ideas_generation_agent,j=_?n.meta?.clarificationQuestions:null,N=Array.isArray(j)&&j.length>0,P=k?.title||v?.title,te=k?.shortDescription||v?.shortDescription,re=_?[P?`**${P}**`:null,te||null,a(N?"ideaMessage.fullSpecAvailable":"ideaMessage.fullSpecAvailableWithFollowup")].filter(Boolean).join(`

`):null,h=n.id===r?.id&&!r?.loadedFromHistory&&!s,ie=(n.scope??l)===C.enum.recipe_formulation_advisor,z=l?ye[l]?.label??"Assistant":"Assistant",D={agentName:z,conversationTitle:u,conversationId:m,userQuery:d,userLabel:a("chat.userLabel"),conversationIdLabel:a("chat.conversationIdLabel")},E=h?null:e.jsxs(be,{children:[e.jsx(qe,{asChild:!0,children:e.jsx(x,{preset:"ai-reply__action","aria-label":a("chat.tooltips.download"),variant:"ghost",size:"icon-lg",children:e.jsx(ze,{className:"pf-ai-reply__action-icon"})})}),e.jsxs(Ie,{align:"end",children:[e.jsx(Z,{onClick:()=>je(n,D),children:a("chat.downloadAs.pdf")}),e.jsx(Z,{onClick:()=>Me(n,D),children:a("chat.downloadAs.markdown")})]})]}),[le,W]=w.useState(!1),[y,se]=w.useState(null),oe=()=>{const t=d??"",o={agentName:z,conversationTitle:u,conversationId:m,scope:l??void 0,relatedEntityId:q};se({snapshotText:Ae(t,n.content,o),defaultTitle:Ce("reply",{userQuery:t}),context:o}),W(!0)},ue=n.timestamp?X(n.timestamp):"",G=n.meta?.durationMs,B=[ue,typeof G=="number"?fe(G):""].filter(Boolean).join(" · "),L=B?e.jsx(Y,{tone:"muted",variant:"caption",className:"pf-ai-reply__time",children:B}):null,U=(()=>{const t=n.meta?.interactionId,o=n.scope??l;return typeof t!="string"||!o?null:e.jsxs(e.Fragment,{children:[e.jsx(V,{interactionId:t,feedbackType:"positive",scope:o}),e.jsx(V,{interactionId:t,feedbackType:"negative",scope:o})]})})(),me=(()=>{const t=n.meta?.interactionId,o=n.scope??l;return typeof t!="string"||!m||o!==C.enum.recipe_formulation_advisor?null:e.jsx(Fe,{conversationId:m,interactionId:t,scope:o})})(),O=h?null:e.jsx(M,{tooltip:a("chat.tooltips.saveToNote"),children:e.jsx(x,{preset:"ai-reply__action","aria-label":a("chat.tooltips.saveToNote"),variant:"ghost",size:"icon-lg",onClick:oe,children:e.jsx(De,{className:"pf-ai-reply__action-icon"})})});return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"pf-ai-reply__root","data-assistant-message":"true","data-appearance":p,ref:h?T:null,children:[p==="workspace"&&e.jsx("div",{className:"pf-ai-reply__avatar","aria-hidden":"true",children:e.jsx(Ne,{icon:Ee,size:"xs"})}),e.jsx("div",{className:"pf-ai-reply__body",children:_?e.jsxs(e.Fragment,{children:[e.jsx(A,{markdown:!0,spacing:p==="workspace"?"flush-start":"default",className:"pf-ai-reply__content",children:re??""}),e.jsx(H,{className:"pf-ai-reply__idea-actions",children:e.jsxs("div",{className:"pf-ai-reply__idea-action-row",children:[L,e.jsx(M,{tooltip:a("chat.tooltips.copyToClipboard"),children:e.jsx(x,{preset:"ai-reply__action","aria-label":a("chat.tooltips.copyToClipboard"),variant:"ghost",size:"icon-lg",onClick:async()=>{await $(n,r||n)},children:e.jsx(J,{className:"pf-ai-reply__action-icon"})})}),E,O,U]})}),N&&g&&e.jsx(_e,{questions:j??[],onQuestionClick:g})]}):e.jsxs(e.Fragment,{children:[e.jsx(A,{markdown:!0,spacing:p==="workspace"?"flush-start":"default",collapsibleSections:ie,openSection:"Formula Overview",isStreaming:h,className:"pf-ai-reply__content",children:h&&ae?S:n.content}),me,e.jsxs(H,{className:"pf-ai-reply__actions",children:[e.jsxs("div",{className:"pf-ai-reply__action-row",children:[L,e.jsx(M,{tooltip:a("chat.tooltips.copyToClipboard"),children:e.jsx(x,{preset:"ai-reply__action","aria-label":a("chat.tooltips.copyToClipboard"),variant:"ghost",size:"icon-lg",onClick:async()=>{await $(n,r||n)},children:e.jsx(J,{className:"pf-ai-reply__action-icon"})})}),E,O,U]}),n.meta?.excludedIngredients?.length&&n.meta?.excludedIngredients?.length>0?e.jsx("div",{className:"pf-ai-reply__excluded",children:e.jsxs(xe,{className:"pf-ai-reply__excluded-alert",children:[e.jsx(Se,{children:n.meta?.excludedIngredients.length>1?a("chat.ingredientsNotAvailableTitle"):a("chat.ingredientNotAvailableTitle")}),e.jsx(Te,{className:"pf-ai-reply__excluded-description",children:n.meta?.excludedIngredients.length>1?a("chat.ingredientsNotAvailableDescription",{ingredients:n.meta?.excludedIngredients.map(t=>t.name).join(", ")}):a("chat.ingredientNotAvailableDescription",{ingredients:n.meta?.excludedIngredients.map(t=>t.name).join(", ")})})]})}):e.jsx("div",{})]}),n.meta?.llmGeneratedFormulaId&&f&&f.id===n.meta.llmGeneratedFormulaId&&e.jsx(Pe,{recipe:f,onPreview:()=>{const t=n.meta?.llmGeneratedFormulaId;i?.(t,n.meta?.interactionId??null)},isPreviewing:b,className:"pf-ai-reply__proposal"})]})})]}),y&&e.jsx(Re,{mode:"reply",open:le,onOpenChange:W,snapshotText:y.snapshotText,defaultTitle:y.defaultTitle,defaultProject:c,trackingContext:{conversationId:y.context.conversationId,scope:y.context.scope,relatedEntityId:y.context.relatedEntityId}})]})});Ge.__docgenInfo={description:"",methods:[],displayName:"AssistantMessage",props:{appearance:{required:!1,tsType:{name:"union",raw:'"default" | "workspace"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"workspace"'}]},description:"Workspace chat uses a branded avatar and a compact reading layout.",defaultValue:{value:'"default"',computed:!1}},message:{required:!0,tsType:{name:"signature",type:"object",raw:`{
  role: "user" | "assistant";
  content: string;
  timestamp?: string;
  context?: Record<string, unknown>;
  attachedContent?: ChatAttachment[];
  data?: WebSocketMessageIncoming["data"];
  id?: string;
  loadedFromHistory?: boolean;
  scope?: WebSocketScope;
  isCancelled?: boolean;
  meta?: {
    attempt?: number | null;
    formulaModifications?: Record<string, unknown> | null;
    excludedIngredients?: Record<string, unknown>[] | null;
    maxAttempts?: number | null;
    llmGeneratedFormulaId?: string | null;
    ideaId?: string | null;
    llmGeneratedIdeaId?: string | null;
    userIdeaId?: string | null;
    interactionId?: string | null;
    relatedEntityId?: string | null;
    clarificationQuestions?: (Record<string, unknown> | string)[] | null;
    durationMs?: number | null;
  };
}`,signature:{properties:[{key:"role",value:{name:"union",raw:'"user" | "assistant"',elements:[{name:"literal",value:'"user"'},{name:"literal",value:'"assistant"'}],required:!0}},{key:"content",value:{name:"string",required:!0}},{key:"timestamp",value:{name:"string",required:!1}},{key:"context",value:{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>",required:!1}},{key:"attachedContent",value:{name:"Array",elements:[{name:"union",raw:`| Partial<File & { id: string }>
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
| "name_conflict"`,elements:[{name:"literal",value:'"uploading"'},{name:"literal",value:'"scanning"'},{name:"literal",value:'"available"'},{name:"literal",value:'"quarantined"'},{name:"literal",value:'"error"'},{name:"literal",value:'"name_conflict"'}],required:!0}},{key:"existingDocumentId",value:{name:"number",required:!1},description:`The library document that already has this file's name, while status is "name_conflict".`},{key:"existingSizeBytes",value:{name:"number",required:!1},description:"That library document's own size and type, so using it attaches what it really is, not the picked file."},{key:"existingMimeType",value:{name:"string",required:!1}},{key:"uploadProgress",value:{name:"number",required:!1},description:'0-100 blob PUT progress; meaningful only while status is "uploading".'},{key:"errorMessage",value:{name:"string",required:!1},description:`Populated when status is "quarantined" or "error" — the backend's failure_reason (free text).`},{key:"sizeBytes",value:{name:"number",required:!0}},{key:"mimeType",value:{name:"string",required:!1}},{key:"name",value:{name:"string",required:!1}},{key:"type",value:{name:"string",required:!1}}]}}]}],raw:"ChatAttachment[]",required:!1}},{key:"data",value:{name:'z.infer["data"]',raw:'WebSocketMessageIncoming["data"]',required:!1}},{key:"id",value:{name:"string",required:!1}},{key:"loadedFromHistory",value:{name:"boolean",required:!1}},{key:"scope",value:{name:"z.infer",elements:[{name:"WebSocketScopeSchema"}],raw:"z.infer<typeof WebSocketScopeSchema>",required:!1}},{key:"isCancelled",value:{name:"boolean",required:!1}},{key:"meta",value:{name:"signature",type:"object",raw:`{
  attempt?: number | null;
  formulaModifications?: Record<string, unknown> | null;
  excludedIngredients?: Record<string, unknown>[] | null;
  maxAttempts?: number | null;
  llmGeneratedFormulaId?: string | null;
  ideaId?: string | null;
  llmGeneratedIdeaId?: string | null;
  userIdeaId?: string | null;
  interactionId?: string | null;
  relatedEntityId?: string | null;
  clarificationQuestions?: (Record<string, unknown> | string)[] | null;
  durationMs?: number | null;
}`,signature:{properties:[{key:"attempt",value:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}],required:!1}},{key:"formulaModifications",value:{name:"union",raw:"Record<string, unknown> | null",elements:[{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>"},{name:"null"}],required:!1}},{key:"excludedIngredients",value:{name:"union",raw:"Record<string, unknown>[] | null",elements:[{name:"Array",elements:[{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>"}],raw:"Record<string, unknown>[]"},{name:"null"}],required:!1}},{key:"maxAttempts",value:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}],required:!1}},{key:"llmGeneratedFormulaId",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!1}},{key:"ideaId",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!1}},{key:"llmGeneratedIdeaId",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!1}},{key:"userIdeaId",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!1}},{key:"interactionId",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!1}},{key:"relatedEntityId",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!1}},{key:"clarificationQuestions",value:{name:"union",raw:"(Record<string, unknown> | string)[] | null",elements:[{name:"Array",elements:[{name:"unknown"}],raw:"(Record<string, unknown> | string)[]"},{name:"null"}],required:!1}},{key:"durationMs",value:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}],required:!1}}]},required:!1}}]}},description:""},lastAssistantMessage:{required:!0,tsType:{name:"union",raw:"MessageHistoryItem | undefined",elements:[{name:"signature",type:"object",raw:`{
  role: "user" | "assistant";
  content: string;
  timestamp?: string;
  context?: Record<string, unknown>;
  attachedContent?: ChatAttachment[];
  data?: WebSocketMessageIncoming["data"];
  id?: string;
  loadedFromHistory?: boolean;
  scope?: WebSocketScope;
  isCancelled?: boolean;
  meta?: {
    attempt?: number | null;
    formulaModifications?: Record<string, unknown> | null;
    excludedIngredients?: Record<string, unknown>[] | null;
    maxAttempts?: number | null;
    llmGeneratedFormulaId?: string | null;
    ideaId?: string | null;
    llmGeneratedIdeaId?: string | null;
    userIdeaId?: string | null;
    interactionId?: string | null;
    relatedEntityId?: string | null;
    clarificationQuestions?: (Record<string, unknown> | string)[] | null;
    durationMs?: number | null;
  };
}`,signature:{properties:[{key:"role",value:{name:"union",raw:'"user" | "assistant"',elements:[{name:"literal",value:'"user"'},{name:"literal",value:'"assistant"'}],required:!0}},{key:"content",value:{name:"string",required:!0}},{key:"timestamp",value:{name:"string",required:!1}},{key:"context",value:{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>",required:!1}},{key:"attachedContent",value:{name:"Array",elements:[{name:"union",raw:`| Partial<File & { id: string }>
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
| "name_conflict"`,elements:[{name:"literal",value:'"uploading"'},{name:"literal",value:'"scanning"'},{name:"literal",value:'"available"'},{name:"literal",value:'"quarantined"'},{name:"literal",value:'"error"'},{name:"literal",value:'"name_conflict"'}],required:!0}},{key:"existingDocumentId",value:{name:"number",required:!1},description:`The library document that already has this file's name, while status is "name_conflict".`},{key:"existingSizeBytes",value:{name:"number",required:!1},description:"That library document's own size and type, so using it attaches what it really is, not the picked file."},{key:"existingMimeType",value:{name:"string",required:!1}},{key:"uploadProgress",value:{name:"number",required:!1},description:'0-100 blob PUT progress; meaningful only while status is "uploading".'},{key:"errorMessage",value:{name:"string",required:!1},description:`Populated when status is "quarantined" or "error" — the backend's failure_reason (free text).`},{key:"sizeBytes",value:{name:"number",required:!0}},{key:"mimeType",value:{name:"string",required:!1}},{key:"name",value:{name:"string",required:!1}},{key:"type",value:{name:"string",required:!1}}]}}]}],raw:"ChatAttachment[]",required:!1}},{key:"data",value:{name:'z.infer["data"]',raw:'WebSocketMessageIncoming["data"]',required:!1}},{key:"id",value:{name:"string",required:!1}},{key:"loadedFromHistory",value:{name:"boolean",required:!1}},{key:"scope",value:{name:"z.infer",elements:[{name:"WebSocketScopeSchema"}],raw:"z.infer<typeof WebSocketScopeSchema>",required:!1}},{key:"isCancelled",value:{name:"boolean",required:!1}},{key:"meta",value:{name:"signature",type:"object",raw:`{
  attempt?: number | null;
  formulaModifications?: Record<string, unknown> | null;
  excludedIngredients?: Record<string, unknown>[] | null;
  maxAttempts?: number | null;
  llmGeneratedFormulaId?: string | null;
  ideaId?: string | null;
  llmGeneratedIdeaId?: string | null;
  userIdeaId?: string | null;
  interactionId?: string | null;
  relatedEntityId?: string | null;
  clarificationQuestions?: (Record<string, unknown> | string)[] | null;
  durationMs?: number | null;
}`,signature:{properties:[{key:"attempt",value:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}],required:!1}},{key:"formulaModifications",value:{name:"union",raw:"Record<string, unknown> | null",elements:[{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>"},{name:"null"}],required:!1}},{key:"excludedIngredients",value:{name:"union",raw:"Record<string, unknown>[] | null",elements:[{name:"Array",elements:[{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>"}],raw:"Record<string, unknown>[]"},{name:"null"}],required:!1}},{key:"maxAttempts",value:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}],required:!1}},{key:"llmGeneratedFormulaId",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!1}},{key:"ideaId",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!1}},{key:"llmGeneratedIdeaId",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!1}},{key:"userIdeaId",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!1}},{key:"interactionId",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!1}},{key:"relatedEntityId",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!1}},{key:"clarificationQuestions",value:{name:"union",raw:"(Record<string, unknown> | string)[] | null",elements:[{name:"Array",elements:[{name:"unknown"}],raw:"(Record<string, unknown> | string)[]"},{name:"null"}],required:!1}},{key:"durationMs",value:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}],required:!1}}]},required:!1}}]}},{name:"undefined"}]},description:""},displayedText:{required:!0,tsType:{name:"string"},description:""},lastMessageRef:{required:!0,tsType:{name:"ReactRefObject",raw:"React.RefObject<HTMLDivElement | null>",elements:[{name:"union",raw:"HTMLDivElement | null",elements:[{name:"HTMLDivElement"},{name:"null"}]}]},description:""},llmGeneratedIdea:{required:!0,tsType:{name:"union",raw:"LLMGeneratedIdea | null | undefined",elements:[{name:"LLMGeneratedIdea"},{name:"null"},{name:"undefined"}]},description:""},selectedIdea:{required:!0,tsType:{name:"union",raw:"Idea | null",elements:[{name:"Idea"},{name:"null"}]},description:""},assistantScope:{required:!0,tsType:{name:"union",raw:"WebSocketScope | null",elements:[{name:"z.infer",elements:[{name:"WebSocketScopeSchema"}],raw:"z.infer<typeof WebSocketScopeSchema>"},{name:"null"}]},description:""},onFollowUpClick:{required:!1,tsType:{name:"signature",type:"function",raw:"(question: string) => void",signature:{arguments:[{type:{name:"string"},name:"question"}],return:{name:"void"}}},description:""},isStreamingComplete:{required:!0,tsType:{name:"boolean"},description:""},llmGeneratedFormula:{required:!1,tsType:{name:"union",raw:`{
  id: string;
  name: string;
  description: string | null;
  initialComponents: unknown[];
  processingSteps: unknown[];
} | null`,elements:[{name:"signature",type:"object",raw:`{
  id: string;
  name: string;
  description: string | null;
  initialComponents: unknown[];
  processingSteps: unknown[];
}`,signature:{properties:[{key:"id",value:{name:"string",required:!0}},{key:"name",value:{name:"string",required:!0}},{key:"description",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!0}},{key:"initialComponents",value:{name:"Array",elements:[{name:"unknown"}],raw:"unknown[]",required:!0}},{key:"processingSteps",value:{name:"Array",elements:[{name:"unknown"}],raw:"unknown[]",required:!0}}]}},{name:"null"}]},description:""},showLlmGeneratedFormula:{required:!1,tsType:{name:"boolean"},description:""},onPreviewRecipe:{required:!1,tsType:{name:"signature",type:"function",raw:`(
  llmFormulaId: string,
  interactionId: string | null,
) => void`,signature:{arguments:[{type:{name:"string"},name:"llmFormulaId"},{type:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}]},name:"interactionId"}],return:{name:"void"}}},description:"`interactionId` is the reply that produced the recipe, not the chat's latest."},conversationTitle:{required:!1,tsType:{name:"string"},description:""},conversationId:{required:!1,tsType:{name:"string"},description:""},userQuery:{required:!1,tsType:{name:"string"},description:"The user's query that produced this answer — drives the download filename."},relatedEntityId:{required:!1,tsType:{name:"string"},description:"The formula/idea this conversation is bound to, if any — used for the note backlink."},currentFormulaProject:{required:!1,tsType:{name:"signature",type:"object",raw:`{
  projectId: number;
  projectName: string;
}`,signature:{properties:[{key:"projectId",value:{name:"number",required:!0}},{key:"projectName",value:{name:"string",required:!0}}]}},description:"The current recipe's project (if any) — pre-fills the save-as-note dialog."}}};export{Ge as A,We as U};
