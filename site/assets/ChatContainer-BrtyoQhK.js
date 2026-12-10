import{r as n,j as c,l as Ie}from"./iframe-B8jzEEzP.js";import{C as qe,a as Se,S as _e}from"./scroll-button-D3d3ZwhU.js";import{M as xe}from"./message-with-markdown-CCYzOaHO.js";import{u as Te}from"./response-stream-l0RL0Gee.js";import{fC as H,c7 as Ce,u as le,a as T,fD as Re,x as Ee,aX as Me,fE as Fe,fF as Ae,fG as Le,e9 as te,fH as D,fI as re,W as P,c1 as Ne,aG as je,cS as Pe,bJ as Be,ca as Ge,fJ as ae,fK as ie,c5 as ze,ct as We}from"./store-C2oTPfWO.js";import{g as U,b as oe}from"./numeric-defaults-CEb0hA8-.js";import{t as $,b as De}from"./trackPosthogEvent-B3wGcsZm.js";import{Q as Oe}from"./QueryNavigator-BnnwUWa7.js";import{u as K}from"./StickToBottom-BALE1XBw.js";import{u as Qe}from"./use-current-formula-project-C7T6q4fg.js";import{s as O,u as Ue}from"./use-ai-assistant-helpers-91wCWphn.js";import{g as $e}from"./newestProposal-MNNSIW-a.js";import{c as se}from"./cn-a2cGjBH1.js";import{b as He,T as Ke}from"./loaders-CKqZ-gr9.js";import{T as Ve}from"./Typography-BKFD7jwf.js";import{u as Xe}from"./use-current-module-D4tj5Di0.js";import{M as Ye}from"./MessageSelectionToolbar-Y6t2LuIf.js";import{A as Ze,U as Je}from"./AssistantMessage-JuPS9CUu.js";import{B as en}from"./button-B3VuzcSk.js";import{u as V}from"./useTranslation-tvnikKBf.js";import{s as ue,b as de,j as nn,k as tn,l as rn,e as an,m as sn}from"./aiAssistant.selectors-6fOJKiAP.js";const ln=U["--group-conversation-query-scroll-clearance"],on=.33,un=800,dn=oe["--group-conversation-query-highlight-hold"],cn=oe["--group-conversation-query-highlight-cleanup"],Q=["pf-ai-query-highlight__radius","pf-ai-query-highlight__transition","pf-ai-query-highlight__duration"];function mn(e,t){let r=!1;const a=()=>{r||(r=!0,e.removeEventListener("scrollend",a),window.clearTimeout(d),t())},d=window.setTimeout(a,un);e.addEventListener("scrollend",a,{once:!0})}function ce({items:e,scope:t,userRequestedFollowRef:r}){const{scrollRef:a,stopScroll:d}=K(),p=n.useRef([]),v=n.useRef(null),[l,o]=n.useState(null);n.useEffect(()=>()=>{p.current.forEach(u=>window.clearTimeout(u))},[]),n.useEffect(()=>{const u=a.current;if(!u)return;const f=()=>{const i=u.querySelectorAll("[data-user-query-index]");if(!i.length){o(null);return}const L=u.getBoundingClientRect().top+u.clientHeight*on;let E=0;i.forEach(S=>{S.getBoundingClientRect().top<=L&&(E=Number(S.dataset.userQueryIndex))}),o(E)};let w=0;const R=()=>{w||(w=window.requestAnimationFrame(()=>{w=0,f()}))};return f(),u.addEventListener("scroll",R,{passive:!0}),()=>{u.removeEventListener("scroll",R),w&&window.cancelAnimationFrame(w)}},[a,e.length]);const m=u=>{p.current.forEach(f=>window.clearTimeout(f)),v.current?.classList.remove("pf-ai-query-highlight__active",...Q),v.current=u,u.classList.add(...Q,"pf-ai-query-highlight__active"),p.current=[window.setTimeout(()=>u.classList.remove("pf-ai-query-highlight__active"),dn),window.setTimeout(()=>{u.classList.remove(...Q),v.current=null},cn)]},A=u=>{const f=a.current,w=f?.querySelector(`[data-user-query-index="${u}"]`);if(!f||!w)return;r.current=!1,d();const R=w.getBoundingClientRect().top-f.getBoundingClientRect().top+f.scrollTop-ln;f.scrollTo({top:Math.max(R,0),behavior:"smooth"}),mn(f,()=>m(w)),$("proxy_chat_query_navigator_jumped",{scope:t,target_index:u,query_count:e.length})},C=u=>{u&&$("proxy_chat_query_navigator_opened",{scope:t,query_count:e.length})};return c.jsx(Oe,{items:e,onSelect:A,activeIndex:l,onOpenChange:C})}ce.__docgenInfo={description:`Bridges the pure QueryNavigator to the chat's stick-to-bottom scroll
context. Must be rendered inside ChatContainerRoot.`,methods:[],displayName:"QueryNavigatorController",props:{items:{required:!0,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
  /** Message id when present, otherwise a positional fallback. React key only. */
  key: string;
  /** Full query text; rendered single-line with CSS truncation. */
  text: string;
}`,signature:{properties:[{key:"key",value:{name:"string",required:!0},description:"Message id when present, otherwise a positional fallback. React key only."},{key:"text",value:{name:"string",required:!0},description:"Full query text; rendered single-line with CSS truncation."}]}}],raw:"QueryNavigatorItem[]"},description:""},scope:{required:!0,tsType:{name:"union",raw:"WebSocketScope | null",elements:[{name:"z.infer",elements:[{name:"WebSocketScopeSchema"}],raw:"z.infer<typeof WebSocketScopeSchema>"},{name:"null"}]},description:""},userRequestedFollowRef:{required:!0,tsType:{name:"ReactRefObject",raw:"React.RefObject<boolean>",elements:[{name:"boolean"}]},description:""}}};const fn=2;function gn(e){return e.role==="user"&&!!e.content}function pn(e){return e.filter(gn).map((t,r)=>({key:t.id??`q-${r}`,text:H(t.content??"")}))}const hn=1e3;function yn(e,t){const r=Ce(e),[a,d]=n.useState(()=>O()),p=r!==null&&t;return n.useEffect(()=>{if(!p)return;d(O());const v=setInterval(()=>d(O()),hn);return()=>clearInterval(v)},[p,r]),r===null?null:Math.max(0,a-r)}function vn(e,t){const[r,a]=n.useState(null),d=n.useCallback(()=>a(null),[]);return n.useEffect(()=>{if(t){a(null);return}const p=()=>{const o=window.getSelection(),m=o?.toString()??"";if(!m.trim()||!o?.anchorNode)return;if(!(o.anchorNode.nodeType===Node.TEXT_NODE?o.anchorNode.parentElement:o.anchorNode)?.closest(e)){a(null);return}const u=o.getRangeAt(0).getBoundingClientRect();u.width!==0&&a({text:m,rect:u})},v=o=>{o.key==="Escape"&&a(null)},l=()=>{window.getSelection()?.toString().trim()||a(null)};return document.addEventListener("mouseup",p),document.addEventListener("keydown",v),document.addEventListener("selectionchange",l),()=>{document.removeEventListener("mouseup",p),document.removeEventListener("keydown",v),document.removeEventListener("selectionchange",l)}},[t,e]),[r,d]}function wn({messageHistory:e,lastMessage:t,lastAssistantMessage:r,displayedText:a,isComplete:d,conversationId:p,showLlmGeneratedFormula:v}){const l=n.useRef(null),o=n.useRef(null),[m,A]=n.useState(0),[C,u]=n.useState(!1),[f,w]=n.useState(!1),R=n.useRef(!1),i=n.useCallback(k=>{u(!k.isAtBottom)},[]);n.useEffect(()=>{if(l.current&&!r?.loadedFromHistory){const k=l.current.getBoundingClientRect().height;A(k)}t?.role==="user"&&A(0)},[a,d,r?.loadedFromHistory,r?.id,t]),n.useEffect(()=>{t?.role==="user"&&o.current&&o.current.scrollToBottom()},[t?.id,t?.role]);const L=n.useRef(0);n.useEffect(()=>{const k=e.length,M=L.current===0&&k>0,N=k-L.current>1;(M||N)&&o.current&&setTimeout(()=>{o.current?.scrollToBottom()},100),L.current=k},[e.length]);const E=n.useRef(void 0);n.useEffect(()=>{p&&E.current!==p&&o.current&&setTimeout(()=>{o.current?.scrollToBottom()},100),E.current=p},[p]),n.useEffect(()=>{e.length>0&&o.current&&setTimeout(()=>{o.current?.scrollToBottom()},150)},[]);const S=n.useRef(v);n.useEffect(()=>{S.current===!0&&v===!1&&o.current&&setTimeout(()=>{o.current?.scrollToBottom()},200),S.current=v},[v]),n.useEffect(()=>{const k=t?.role==="assistant",M=!d&&!r?.loadedFromHistory,N=k&&M;w(N),N&&(R.current=!1)},[t?.role,d,r?.loadedFromHistory]);const j=n.useMemo(()=>{const k=window.innerHeight;if(!r?.loadedFromHistory){const M=k-(U["--group-conversation-chat-viewport-clearance"]+m);return M<U["--group-conversation-chat-padding-threshold"]?"var(--group-conversation-chat-padding-minimum)":`${M}px`}return"var(--group-conversation-chat-padding-minimum)"},[r?.loadedFromHistory,m]);return{lastMessageRef:l,scrollButtonRef:o,showScrollButton:C,isModelResponding:f,userRequestedFollowRef:R,handleScrollStateChange:i,dynamicPaddingBottom:j}}function me({messageHistory:e,showScrollButton:t}){const{t:r}=V("assistant"),a=le(),d=T(ue),p=T(de);return e.length===0||p[d]?.loadAllMessages||p[d]?.messageHistory.length<20||!t?null:c.jsx("div",{className:"pf-ai-thread-jump__root",children:c.jsx(en,{variant:"outline",size:"sm",className:"pf-ai-thread-jump__button",onClick:()=>a(Re({scope:d,loadAllMessages:!0})),children:r("chat.loadAllMessages")})})}me.__docgenInfo={description:"",methods:[],displayName:"ChatScrollButton",props:{messageHistory:{required:!0,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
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
}`,signature:{properties:[{key:"attempt",value:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}],required:!1}},{key:"formulaModifications",value:{name:"union",raw:"Record<string, unknown> | null",elements:[{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>"},{name:"null"}],required:!1}},{key:"excludedIngredients",value:{name:"union",raw:"Record<string, unknown>[] | null",elements:[{name:"Array",elements:[{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>"}],raw:"Record<string, unknown>[]"},{name:"null"}],required:!1}},{key:"maxAttempts",value:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}],required:!1}},{key:"llmGeneratedFormulaId",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!1}},{key:"ideaId",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!1}},{key:"llmGeneratedIdeaId",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!1}},{key:"userIdeaId",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!1}},{key:"interactionId",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!1}},{key:"relatedEntityId",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!1}},{key:"clarificationQuestions",value:{name:"union",raw:"(Record<string, unknown> | string)[] | null",elements:[{name:"Array",elements:[{name:"unknown"}],raw:"(Record<string, unknown> | string)[]"},{name:"null"}],required:!1}},{key:"durationMs",value:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}],required:!1}}]},required:!1}}]}}],raw:"MessageHistoryItem[]"},description:""},showScrollButton:{required:!0,tsType:{name:"boolean"},description:""}}};function kn({onScrollStateChange:e}){const{isAtBottom:t,escapedFromLock:r}=K();return n.useEffect(()=>{e({isAtBottom:t,escapedFromLock:r})},[t,r,e]),null}function bn({isModelResponding:e,userRequestedFollowRef:t}){const{stopScroll:r,escapedFromLock:a}=K();return n.useEffect(()=>{if(e){t.current||r();const d=setInterval(()=>{t.current||r()},16);return()=>{clearInterval(d)}}},[e,r,t]),n.useEffect(()=>{e&&a&&t.current&&(t.current=!1)},[e,a,t]),null}function In({startedAt:e}){const{t}=V(["assistant","common"]),r=yn(e,!0);return c.jsxs("div",{className:"pf-ai-thread__thinking",children:[c.jsx(He,{size:"md",className:"pf-ai-thread__thinking-dot"}),c.jsx(Ke,{size:"md",className:"pf-ai-thread__thinking-label",text:r===null?void 0:t("chat.thinkingWithElapsed",{elapsed:We(r),label:t("common:loaders.thinking")})})]})}function qn(e,t){const r=e[0];if(!r||r.role!=="assistant"||!t)return;const a=t.indexOf(r),d=a>0?t[a-1]:void 0;return d?.role==="user"&&d.content?H(d.content):void 0}function Sn({messageHistory:e,appearance:t="default",className:r,onFollowUpClick:a,afterMessages:d}){const{t:p}=V("assistant"),v=T(s=>s.auth?.user?.name),l=T(ue),o=T(de),{formula:m,llmGeneratedFormulaLoading:A}=T(Ee),C=T(nn),u=C?.llmGeneratedFormula,f=T(tn),w=T(rn),{selectedIdea:R}=T(Me),i=le(),L=Xe(),E=T(an),S=l?E[l]?.id:void 0,j=l?E[l]?.title||o[l]?.title:void 0,k=l?E[l]?.relatedEntityId:void 0,M=l?o[l]?.messageHistory:void 0,N=Qe();n.useEffect(()=>()=>{i(Fe()),i(Ae())},[i]),n.useEffect(()=>{S&&i(Le({conversationId:S}))},[S,i]);const{isConversationReadyForInteraction:X}=Ue(),Y=n.useRef(null),I=n.useMemo(()=>e.slice().reverse().find(s=>s.role==="assistant"),[e]),fe=n.useMemo(()=>e[e.length-1],[e]),Z=n.useMemo(()=>pn(e),[e]),{displayedText:B,isComplete:G}=Te({textStream:!I?.loadedFromHistory&&I?.content?I?.content:"",mode:"typewriter",characterChunkSize:15}),{lastMessageRef:ge,scrollButtonRef:pe,showScrollButton:he,isModelResponding:J,userRequestedFollowRef:z,handleScrollStateChange:ye,dynamicPaddingBottom:ve}=wn({messageHistory:e,lastMessage:fe,lastAssistantMessage:I,displayedText:B,isComplete:G,conversationId:S,showLlmGeneratedFormula:f}),[W,ee]=vn("[data-assistant-message]",J),_=n.useRef(new Set),we=n.useMemo(()=>!X(l),[l,X]),ke=T(sn(l)),ne=n.useCallback((s,h)=>{if(f){i(te(!1));return}i(D(s)),m?.id&&i(re({llmFormulaId:+s,userFormulaId:+m.id,interactionId:h??""})),i(te(!0))},[i,m?.id,f]);n.useEffect(()=>{if(!m?.id)return;let s=!1;const h=e.find(y=>y.meta?.relatedEntityId&&y.meta.relatedEntityId!==m?.id&&y.scope===P.enum.recipe_formulation_advisor);if(!h)return;const g=`${h.meta?.relatedEntityId}-${m?.id}`;if(Y.current!==g)return(async()=>{try{const y=l||P.enum.recipe_formulation_advisor;i(Ne({scope:y}));const q=await je(Pe,i,{scope:y,relatedEntityType:"formula",relatedEntityId:m?.id,page:1,size:1});if(s)return;i(Be({conversationHistoryItem:q?.[0]||null,navigate:()=>{},match:L})),Y.current=g}catch(y){Ie.error("Failed to reload conversation after entity mismatch",y)}})(),()=>{s=!0}},[e,m?.id,i,L,l]);const be=n.useMemo(()=>{let s=-1,h=qn(e,M);return e.map((g,y)=>{if(!g.content)return null;const q=g.role==="assistant";q||(s+=1,h=H(g.content));const b=q&&g.id!==null&&g.id===I?.id;return c.jsx(xe,{className:se(g.role==="user"?"pf-ai-thread__turn-user":"pf-ai-thread__turn-assistant"),children:c.jsx("div",{className:"pf-ai-thread__turn-content",children:q?c.jsx(Ze,{appearance:t,message:g,lastAssistantMessage:b?I:void 0,displayedText:b?B:"",lastMessageRef:ge,llmGeneratedIdea:w,selectedIdea:R,assistantScope:l,onFollowUpClick:a,isStreamingComplete:b?G:!0,llmGeneratedFormula:u,showLlmGeneratedFormula:f,onPreviewRecipe:ne,conversationTitle:j,conversationId:S,userQuery:h,relatedEntityId:k,currentFormulaProject:N}):c.jsx(Je,{appearance:t,memberName:v,message:g,messageIndex:y,queryIndex:s})})},`${g.id?.toString()}-${g.role}-${y?.toString()}`)})},[e,t,v,M,I,B,w,R,j,S,k,N,l,a,G,u,f,ne]);return n.useEffect(()=>{const s=I?.data?.timestamp;if(!s)return;const h=s.includes("Z")?s:`${s}Z`,g=new Date(h);if(new Date().getTime()-g.getTime()<1e4){for(let q=e.length-1;q>=0;q--){const b=e[q];if(b.role!=="assistant")continue;const x=b.meta?.llmGeneratedFormulaId;if(typeof x=="string"&&b.meta?.interactionId===C?.interaction.id&&C?.interaction.attributes.status==="completed"&&C?.interaction.shouldAutoOpenDiffMode&&!_.current.has(`diff-${x}`)){_.current.add(`diff-${x}`),i(D(x));const F=b.meta?.interactionId;typeof F=="string"&&m?.id&&(i(re({llmFormulaId:+x,userFormulaId:+m.id,interactionId:F})),$("proxy_formulation_agent_proposal_compared",{...De(m.id),formula_id:String(m.id),llm_generated_formula_id:String(x),interaction_id:F,scope:b.scope,comparison_type:"proposed_vs_current",trigger:"auto"})),i(Ge(!1));break}}for(let q=e.length-1;q>=0;q--){const b=e[q];if(b.role!=="assistant")continue;const x=b.meta?.llmGeneratedIdeaId,F=b.meta?.userIdeaId;if(b.scope===P.enum.ideas_generation_agent&&(typeof x=="string"||typeof F=="string")&&!_.current.has(`idea-${x||F}`)){_.current.add(`idea-${x||F}`),typeof F=="string"?i(ae(F)):typeof x=="string"&&(i(ie(x)),i(ze(!0)));break}}}},[e,I,C,m?.id,i]),n.useEffect(()=>{e.length>0||_.current.forEach(s=>{s.startsWith("history-")&&_.current.delete(s)})},[e.length]),n.useEffect(()=>{if(!I?.loadedFromHistory||e.length===0)return;const s=$e(e);if(!s)return;const h=`history-formula-${s}`;_.current.has(h)||f||A||(_.current.add(h),i(D({llmFormulaId:s,autoShowPreview:!1})))},[e,I?.loadedFromHistory,f,A,i]),n.useEffect(()=>{if(I?.loadedFromHistory&&e.length!==0)for(let s=e.length-1;s>=0;s--){const h=e[s];if(h.role!=="assistant"||h.scope!==P.enum.ideas_generation_agent)continue;const g=h.meta?.llmGeneratedIdeaId,y=h.meta?.userIdeaId;if(typeof y=="string"&&!_.current.has(`history-idea-${y}`)){_.current.add(`history-idea-${y}`),i(ae(y));break}if(typeof g=="string"&&!_.current.has(`history-idea-${g}`)){_.current.add(`history-idea-${g}`),i(ie(g));break}}},[e,I?.loadedFromHistory,i]),c.jsx("div",{className:"pf-ai-thread__root","data-appearance":t,children:c.jsxs(qe,{className:"pf-ai-thread__scroll",children:[c.jsxs(Se,{className:se("pf-ai-thread__content",r),style:t==="workspace"?void 0:{paddingBottom:ve},children:[e.length>0?be:c.jsx(Ve,{variant:"body-compact",className:"pf-ai-thread__empty",children:p("chat.noMessages")}),d,we&&!o[l]?.error&&c.jsx(In,{startedAt:ke})]}),c.jsx("div",{className:"pf-ai-thread__follow",onClick:()=>{z.current=!0},children:c.jsx(_e,{ref:pe,className:"pf-ai-thread__follow-button"})}),c.jsx(me,{messageHistory:e,showScrollButton:he}),c.jsx(kn,{onScrollStateChange:ye}),c.jsx(bn,{isModelResponding:J,userRequestedFollowRef:z}),Z.length>=fn&&c.jsx("div",{className:"pf-ai-thread__navigator",children:c.jsx(ce,{items:Z,scope:l,userRequestedFollowRef:z})}),W&&a&&c.jsx(Ye,{rect:W.rect,onAsk:()=>{a(W.text),ee()},onDismiss:ee})]})})}Sn.__docgenInfo={description:"",methods:[],displayName:"ChatWithCustomScroll",props:{messageHistory:{required:!0,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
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
}`,signature:{properties:[{key:"attempt",value:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}],required:!1}},{key:"formulaModifications",value:{name:"union",raw:"Record<string, unknown> | null",elements:[{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>"},{name:"null"}],required:!1}},{key:"excludedIngredients",value:{name:"union",raw:"Record<string, unknown>[] | null",elements:[{name:"Array",elements:[{name:"Record",elements:[{name:"string"},{name:"unknown"}],raw:"Record<string, unknown>"}],raw:"Record<string, unknown>[]"},{name:"null"}],required:!1}},{key:"maxAttempts",value:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}],required:!1}},{key:"llmGeneratedFormulaId",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!1}},{key:"ideaId",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!1}},{key:"llmGeneratedIdeaId",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!1}},{key:"userIdeaId",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!1}},{key:"interactionId",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!1}},{key:"relatedEntityId",value:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}],required:!1}},{key:"clarificationQuestions",value:{name:"union",raw:"(Record<string, unknown> | string)[] | null",elements:[{name:"Array",elements:[{name:"unknown"}],raw:"(Record<string, unknown> | string)[]"},{name:"null"}],required:!1}},{key:"durationMs",value:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}],required:!1}}]},required:!1}}]}}],raw:"MessageHistoryItem[]"},description:""},appearance:{required:!1,tsType:{name:"union",raw:'"default" | "workspace"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"workspace"'}]},description:"",defaultValue:{value:'"default"',computed:!1}},className:{required:!1,tsType:{name:"string"},description:""},onFollowUpClick:{required:!1,tsType:{name:"signature",type:"function",raw:"(question: string) => void",signature:{arguments:[{type:{name:"string"},name:"question"}],return:{name:"void"}}},description:""},afterMessages:{required:!1,tsType:{name:"ReactNode"},description:`Rendered at the end of the thread, inside the message frame. Used for
client-side turns that are not part of the conversation history.`}}};export{Sn as C};
