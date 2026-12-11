import{r as K,j as k}from"./iframe-B4BdfQBA.js";import{A as qe}from"./AIComposer-PKjdgpXa.js";import"./ConversationWorkspace-D5Fh71VK.js";import{t as y}from"./index-Ce-MCadu.js";import{a as W,x as Te,br as _e,bs as Ae,bt as q,bu as Ie,bv as Ce,bw as Se,bx as Fe}from"./store-BCNjBhs6.js";import{T as Ee}from"./TiptapPromptInputTextarea-CznOHtEQ.js";import{C as xe}from"./ChatUploadConflictDialog-Bd1xljSo.js";import{D as Pe,a as Ne,A as Ue}from"./acceptedFileTypes-BiiB-6uY.js";import{f as E}from"./helpers-BUPkAPg2.js";import{u as De}from"./use-ai-assistant-helpers-QWgAg99Y.js";import{i as ze}from"./featureFlags-R30pJjMx.js";import{u as Be}from"./use-current-module-Ccr5esbF.js";import{u as X}from"./useTranslation-CmnMyrv7.js";import{s as Me}from"./aiAssistant.selectors-D3FvIz2b.js";const x=10*1024*1024,P=10*1024*1024,Re=Ne,Le=Pe,N=t=>{const s=t.lastIndexOf(".");return s>=0?t.slice(s+1).toLowerCase():""},Y=(t,s)=>Re.includes(N(s))||Object.keys(Ue).includes(t),je=t=>Y(t.type,t.name),Oe=t=>{const s=t.lastIndexOf(".");return(s>0?t.slice(0,s):t).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"file"},Ve=t=>t.reduce((s,d)=>s+("noteFileBytes"in d?d.noteFileBytes??0:0),0),$e=(t,s,d=0)=>{const l=[],f=[],h=new Set(s.map(i=>`${i.fileName}:${i.sizeBytes}`));let n=d+s.reduce((i,g)=>i+g.sizeBytes,0);return t.forEach(i=>{if(!je(i)){l.push({fileName:i.name,reason:"invalid_type"});return}const g=`${i.name}:${i.size}`;if(h.has(g)){l.push({fileName:i.name,reason:"duplicate"});return}if(i.size>x){l.push({fileName:i.name,reason:"file_too_large"});return}if(n+i.size>P){l.push({fileName:i.name,reason:"total_too_large"});return}f.push(i),h.add(g),n+=i.size}),{valid:f,errors:l}},Ke=t=>{if(!Y(t.contentType,t.name))return"invalid_type";if(t.sizeBytes>x)return"file_too_large"},ut=(t,s,d=0)=>{const l=[],f=[];let h=d+s.reduce((n,i)=>n+i.sizeBytes,0);return t.forEach(n=>{if(s.some(v=>v.documentId===n.id))return;const i=n.displayName??n.name,g=Ke(n);if(g){l.push({fileName:i,reason:g});return}if(h+n.sizeBytes>P){l.push({fileName:i,reason:"total_too_large"});return}f.push({attachmentKind:"uploaded_file",id:`library-${n.id}`,fileName:i,fileExtension:N(n.name),documentId:n.id,status:"available",sizeBytes:n.sizeBytes,mimeType:n.contentType}),h+=n.sizeBytes}),{attachments:f,errors:l}},We=(t,s,d=0)=>{const{valid:l,errors:f}=$e(t,s,d);return{attachments:l.map(n=>({attachmentKind:"uploaded_file",id:`uploaded-${Oe(n.name)}-${crypto.randomUUID().slice(0,8)}`,fileName:n.name,fileExtension:N(n.name),sizeBytes:n.size,mimeType:n.type||void 0,status:"uploading",uploadProgress:0})),files:l,errors:f}};function Xe({upload:t,focusRequest:s,contextFormulaId:d,value:l,onValueChange:f,onSubmit:h,isLoading:n=!1,placeholder:i,className:g,externalAttachedContent:v,disabled:A=!1,actionsDisabled:H=A,leftActions:Z,rightActions:G,enableMentions:J,mentionPosition:Q="above",enableDragDrop:ee}){const{t:o}=X("assistant"),{t:U}=X("common"),te=i??o("chatInput.inputPlaceholder"),[ae,D]=K.useState(""),{getAttachmentIcon:ne,getAttachmentName:ie}=De(),z=l!==void 0?l:ae,re=f||D,I=W(Me),{formula:se}=W(Te),{isFormula:le}=Be(),B=J??_e(I),C=v!==void 0?v:t.getAttachments(),oe=C.flatMap((e,a)=>{if(d&&e.type==="formula"&&String(e.id)===d)return[];const r=Ae(e);return r.map((u,m)=>({attachment:u,index:a,chipKey:`${a}-${m}`,removableRegion:r.length>1&&"values"in u?u.values?.[0]?.value:void 0}))}),{startUpload:ue,cancelUpload:de}=t,[ce,M]=K.useState(new Set),c=C.find(e=>q(e)&&e.status==="name_conflict"&&!ce.has(e.id))??null,T=t.setAttachments,R=e=>{switch(e.reason){case"invalid_type":y.error(o("chatInput.fileUpload.errors.invalid_type",{fileName:e.fileName}));return;case"duplicate":y.error(o("chatInput.fileUpload.errors.duplicate",{fileName:e.fileName}));return;case"file_too_large":y.error(o("chatInput.fileUpload.errors.file_too_large",{fileName:e.fileName,limit:E(x)}));return;case"total_too_large":y.error(o("chatInput.fileUpload.errors.total_too_large",{fileName:e.fileName,limit:E(P)}));return;case"read_failed":y.error(o("chatInput.fileUpload.errors.read_failed",{fileName:e.fileName}))}},L=e=>{const a=t.getAttachments(),r=a.filter(q),{attachments:u,files:m,errors:b}=We(e,r,Ve(a));u.length>0&&(T([...a,...u]),u.forEach((w,p)=>{ue(w.id,m[p])})),b.forEach(R)},j=ee??(!!I&&Ie(I)),me=e=>{if(!j)return;const a=Array.from(e.clipboardData?.items??[]).filter(r=>r.kind==="file").map(r=>r.getAsFile()).filter(r=>r!==null);a.length!==0&&(e.preventDefault(),L(a))},O=Ce(C),pe=()=>{A||z.trim().length&&(O||(h?.(),l||D(""),v===void 0&&T([])))},V=e=>{const a=t.getAttachments(),r=a[e];q(r)&&de(r.id),T(a.filter((u,m)=>m!==e))},fe=e=>{V(e)},ge=(e,a)=>{T(t.getAttachments().map((r,u)=>u===e?Fe(r,a):r))},$=e=>M(a=>new Set(a).add(e)),he=e=>M(a=>{const r=new Set(a);return r.delete(e),r}),ye=e=>{const a=t.getAttachments().findIndex(r=>q(r)&&r.id===e);a>=0&&V(a)},ve=async e=>{const a=await t.keepBothDocuments(e.id);a==="started"||a==="abandoned"||($(e.id),y.error(o(a==="no_free_name"?"chatInput.fileUpload.conflict.keepBothFailed":"chatInput.fileUpload.conflict.keepBothLookupFailed",{fileName:e.fileName})))},be=oe.map(({attachment:e,index:a,chipKey:r,removableRegion:u})=>{const m=ie(e),b=e.type==="previous_conversation",w=q(e),p=w?e.status:void 0,S=p==="uploading"||p==="scanning",_=p==="name_conflict",F=p==="quarantined"||p==="error"||_;return{id:Se(e)?e.id:`attachment-${r}`,label:b?m||o("agenticMigration.previousConversationChip"):m??"",icon:!S&&!F?ne(e):void 0,tone:b?"warning":F?"error":"neutral",pending:S,tooltip:F&&w?e.errorMessage:void 0,status:w?{label:_?o("chatInput.fileUpload.status.nameConflict"):S?o(p==="scanning"?"chatInput.fileUpload.status.scanning":"chatInput.fileUpload.status.uploading"):p==="quarantined"?o("chatInput.fileUpload.status.quarantined"):p==="error"?o("chatInput.fileUpload.status.error"):E(e.sizeBytes),onAction:_?()=>he(e.id):void 0,actionLabel:_?o("chatInput.fileUpload.conflict.resolve",{fileName:e.fileName}):void 0}:void 0,onRemove:u!==void 0?()=>ge(a,u):!e.type?.includes("region")&&!b?()=>fe(a):void 0,removeLabel:m?U("buttons.removeChip",{name:m}):U("buttons.remove")}}),we=k.jsx(xe,{attachment:c,onUseExisting:()=>{if(!c)return;const e=t.attachExistingDocument(c.id);e!=="attached"&&e!=="abandoned"&&R({fileName:c.fileName,reason:e})},onKeepBoth:()=>c?ve(c):Promise.resolve(),onRemove:()=>c&&ye(c.id),onClose:()=>c&&$(c.id)}),ke=ze("VITE_FF_SCRM_6911_CHAT_DRAG_DROP");return k.jsxs(k.Fragment,{children:[k.jsx(qe,{value:z,onValueChange:re,onSubmit:pe,isLoading:n,disabled:A,actionsDisabled:H,submitDisabled:O,className:g,attachments:be,leftActions:Z||void 0,rightActions:G||void 0,editor:k.jsx(Ee,{focusRequest:s,placeholder:te,className:"pf-ai-composer__editor",enableMentions:B,mentionPosition:Q,currentFormula:le&&B?se:null,onPaste:me}),drop:ke&&j?{onFilesAdded:L,accept:Le,title:o("chatInput.dropFilesTitle"),description:o("chatInput.dropFilesSubtitle")}:void 0}),we]})}Xe.__docgenInfo={description:"",methods:[],displayName:"ChatInputWithAttachment",props:{upload:{required:!0,tsType:{name:"ComposerAttachmentUpload"},description:""},focusRequest:{required:!1,tsType:{name:"number"},description:"A changed nonzero request focuses the editable composer after updating its draft."},contextFormulaId:{required:!1,tsType:{name:"string"},description:"The recipe already displayed in the conversation header remains sent as context without a duplicate chip."},value:{required:!1,tsType:{name:"string"},description:""},onValueChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:""},onSubmit:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},isLoading:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},placeholder:{required:!1,tsType:{name:"string"},description:""},className:{required:!1,tsType:{name:"string"},description:""},handleClick:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},externalAttachedContent:{required:!1,tsType:{name:"Array",elements:[{name:"union",raw:`| Partial<File & { id: string }>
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
| "name_conflict"`,elements:[{name:"literal",value:'"uploading"'},{name:"literal",value:'"scanning"'},{name:"literal",value:'"available"'},{name:"literal",value:'"quarantined"'},{name:"literal",value:'"error"'},{name:"literal",value:'"name_conflict"'}],required:!0}},{key:"existingDocumentId",value:{name:"number",required:!1},description:`The library document that already has this file's name, while status is "name_conflict".`},{key:"existingSizeBytes",value:{name:"number",required:!1},description:"That library document's own size and type, so using it attaches what it really is, not the picked file."},{key:"existingMimeType",value:{name:"string",required:!1}},{key:"uploadProgress",value:{name:"number",required:!1},description:'0-100 blob PUT progress; meaningful only while status is "uploading".'},{key:"errorMessage",value:{name:"string",required:!1},description:`Populated when status is "quarantined" or "error" — the backend's failure_reason (free text).`},{key:"sizeBytes",value:{name:"number",required:!0}},{key:"mimeType",value:{name:"string",required:!1}},{key:"name",value:{name:"string",required:!1}},{key:"type",value:{name:"string",required:!1}}]}}]}],raw:"ChatAttachment[]"},description:""},onAttachedContentChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(attachedContent: ChatAttachment[]) => void",signature:{arguments:[{type:{name:"Array",elements:[{name:"union",raw:`| Partial<File & { id: string }>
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
| "name_conflict"`,elements:[{name:"literal",value:'"uploading"'},{name:"literal",value:'"scanning"'},{name:"literal",value:'"available"'},{name:"literal",value:'"quarantined"'},{name:"literal",value:'"error"'},{name:"literal",value:'"name_conflict"'}],required:!0}},{key:"existingDocumentId",value:{name:"number",required:!1},description:`The library document that already has this file's name, while status is "name_conflict".`},{key:"existingSizeBytes",value:{name:"number",required:!1},description:"That library document's own size and type, so using it attaches what it really is, not the picked file."},{key:"existingMimeType",value:{name:"string",required:!1}},{key:"uploadProgress",value:{name:"number",required:!1},description:'0-100 blob PUT progress; meaningful only while status is "uploading".'},{key:"errorMessage",value:{name:"string",required:!1},description:`Populated when status is "quarantined" or "error" — the backend's failure_reason (free text).`},{key:"sizeBytes",value:{name:"number",required:!0}},{key:"mimeType",value:{name:"string",required:!1}},{key:"name",value:{name:"string",required:!1}},{key:"type",value:{name:"string",required:!1}}]}}]}],raw:"ChatAttachment[]"},name:"attachedContent"}],return:{name:"void"}}},description:""},disabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},actionsDisabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"disabled = false",computed:!1}},leftActions:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},rightActions:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},enableMentions:{required:!1,tsType:{name:"boolean"},description:"Override to enable/disable formula @ mentions (defaults to the unified Formulation scope)"},mentionPosition:{required:!1,tsType:{name:"union",raw:'"above" | "below"',elements:[{name:"literal",value:'"above"'},{name:"literal",value:'"below"'}]},description:'Position of the mention picker dropdown. Default is "above" (for inputs at bottom of screen)',defaultValue:{value:'"above"',computed:!1}},enableDragDrop:{required:!1,tsType:{name:"boolean"},description:"Override to enable/disable drag & drop file uploads (defaults to the unified Formulation scope + feature flag)"}}};export{Xe as C,Le as F,P as M,x as a,ut as b,We as c,Ke as g,Ve as s};
