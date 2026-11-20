import{j as o,r as p}from"./iframe-Dl1lDpzy.js";import{F as k,P as E,G as P,S as R,a as B,C as T}from"./ChatInput-DH5PGLHl.js";import"./preload-helper-PPVm8Dsz.js";import"./AIComposer-DOSqBxNu.js";import"./button-BSELBa7P.js";import"./Indicator-B4a0lBmn.js";import"./loader-circle-Nde9cJwr.js";import"./sheet-BXvHeCVK.js";import"./overlay-dialog-BFwsuOBu.js";import"./use-mobile-9rIIVi9O.js";import"./message-square-B11qfzk-.js";import"./chevron-right-BoGOSJYF.js";import"./layers-BthGqzMB.js";import"./prompt-input-DT6yLGch.js";import"./textarea-rhsJmV8-.js";import"./file-upload-DXL6MHYm.js";import"./composed-typography-BakEe9F7.js";import"./arrow-up-right-D7ECQk3z.js";import"./sparkles-CxIusHsX.js";import"./square-CyUSMXHH.js";import"./arrow-up-Bt_x70qJ.js";import"./book-open-BhWX7se3.js";import"./book-DPlGsCzF.js";import"./plus-DHbYhL9E.js";import"./ChatInputWithAttachment-B1GSo9hv.js";import"./TiptapPromptInputTextarea-DsXajhbi.js";import"./index-C0FqXvCU.js";import"./index-uzqOg08j.js";import"./index.module-CdUWkv7M.js";import"./use-paginated-api-c6Wt70I-.js";import"./request-DDKV_C2H.js";import"./trackPosthogEvent-D6UqhNws.js";import"./jsonApiHandler-C0lzjZUC.js";import"./SearchByConfig-CgyE-QPn.js";import"./apiUrl-BfsqMGkV.js";import"./FormulaMentionText-BDoUyun6.js";import"./FormulaMentionInlineChip-CAsoxkaB.js";import"./dialog-Bc3pQdT_.js";import"./badge-C_gh9Fxq.js";import"./accordion-Xj1014La.js";import"./accordion-DObkRNFr.js";import"./useCollapsiblePanel-B_jgOLxt.js";import"./skeleton-Bv6B6lMS.js";import"./use-api-r7lGeUwD.js";import"./package-x-2EqatsH3.js";import"./ChatUploadConflictDialog-Dh3YSuSz.js";import"./acceptedFileTypes-BiiB-6uY.js";import"./use-ai-assistant-helpers-Db1eMsV9.js";import"./aiAssistant.selectors-Th96TdA2.js";import"./sliders-horizontal-dR8pT1Is.js";import"./corner-down-right-Cmrkxtkx.js";import"./globe-vJ_Zbxdi.js";import"./file-B55SX_8J.js";import"./image-C-QqJ3I6.js";import"./file-spreadsheet-Bx-kTHzq.js";import"./presentation-9_gfA1Br.js";import"./file-text-CUeLzS-r.js";import"./featureFlags-R30pJjMx.js";import"./use-current-module-DaOuEhve.js";import"./use-route-formula-Cc2zcOMi.js";import"./use-permissions-Dn-YEyIP.js";const{expect:f,fn:U,userEvent:r,within:v}=__STORYBOOK_MODULE_TEST__;function w({state:e,onAction:a}){const[t,s]=p.useState(""),[c,j]=p.useState(!1),[_,O]=p.useState("No action"),[x,A]=p.useState(e==="uploading"?[{attachmentKind:"uploaded_file",id:"upload-local",fileName:"oat-spec",fileExtension:"pdf",status:"uploading",sizeBytes:1024,uploadProgress:35}]:[]),n=i=>{O(i),a(i)},S=e==="disabled"||e==="submitting",D={getAttachments:()=>x,setAttachments:A,startUpload:()=>n("Upload requested; no transport in this fixture"),cancelUpload:()=>n("Upload cancelled"),linkPickedDocuments:()=>n("Link requested"),attachExistingDocument:()=>"abandoned",keepBothDocuments:()=>Promise.resolve("no_free_name")},C=()=>n(`Send: ${t}`);return o.jsxs("div",{className:"pf-story-ai-assistant-scoped-composer-frame",children:[o.jsx(T,{upload:D,value:t,onValueChange:s,attachedContent:x,onAttachedContentChange:A,onSubmit:C,disabled:S,actionsDisabled:e==="disabled",isLoading:e==="submitting",isPending:e==="pending",onShowPromptGuide:()=>n("Open prompt guide"),leftActions:o.jsxs(o.Fragment,{children:[o.jsx(B,{}),o.jsx(k,{}),o.jsx(P,{onClick:()=>n("Open context search"),disabled:S}),o.jsx(E,{showPromptSuggestions:c,onClick:()=>{j(!c),n("Toggle examples")}})]}),rightActions:o.jsx(R,{onSubmit:C,disabled:!t.trim()||S||x.some(i=>"status"in i&&i.status==="uploading"),isPending:e==="pending",isSubmitting:e==="submitting",onCancel:()=>n("Stop generation")})},e),o.jsx("output",{"aria-label":"Composer result",children:_}),o.jsx("p",{children:"New uploads stay pending because this fixture has no upload transport."})]})}const Le={title:"Patterns/ProxyAI/Scoped composer",id:"patterns-ai-scoped-composer",component:w,subcomponents:{ChatInput:T,ScopeChangeAction:B,SubmitAction:R,GlobalSearchAction:P,PromptSuggestionsAction:E,FileUploadAction:k},tags:["autodocs"],render:e=>o.jsx(w,{...e},e.state),beforeEach:()=>{const e=[],a=(t,s,c)=>{typeof t[s]!="function"&&(Object.defineProperty(t,s,{value:c,configurable:!0}),e.push(()=>Reflect.deleteProperty(t,s)))};return a(document,"elementFromPoint",()=>null),a(Range.prototype,"getClientRects",()=>[]),a(Range.prototype,"getBoundingClientRect",()=>new DOMRect),()=>e.forEach(t=>t())},args:{state:"ready",onAction:U()},argTypes:{state:{control:"inline-radio",options:["ready","pending","submitting","disabled","uploading"]},onAction:{control:!1}},parameters:{store:{preloadedState:{aiAssistant:{assistantScope:"recipe_formulation_advisor"}}},route:"/assistant",docs:{description:{component:`The real ChatInput composes the Tiptap composer, attachments and source action components. The standalone scope selector lists the actual registry entries; recipe-bound scopes require the recipe route. The fixture uses the same controlled value and attachments contracts and reports host actions without connecting a WebSocket or pretending uploads succeed.

### API and lifecycle
ChatInput requires upload, value, onValueChange and onSubmit. Optional attachedContent/onAttachedContentChange own selection externally. leftActions/rightActions are actual React slots, not new visual variants. disabled controls editing; actionsDisabled defaults to disabled except during pending response, preserving stop access. SubmitAction distinguishes empty/disabled, pending (onCancel), submitting (locked) and ready (onSubmit). ScopeChangeAction dispatches the actual selected scope and performs route-recipe attachment for Regulatory.

### Accessibility and host obligations
The named rich textbox, agent combobox and action buttons retain native keyboard behavior. Prompt guidance is now a keyboard button using its existing callback. The host must gate submit while uploads block sending, maintain attachment lifecycle across responsive mounts, handle service failures and preserve typed text. This fixture starts empty so its typing is the actual editor interaction. Mention picker and conflict details have dedicated family pages. The state scenario picker remounts upload examples to preserve their initial-state contract.`}}}},d={},m={play:async({canvasElement:e,args:a})=>{const t=v(e);await r.click(t.getByRole("textbox")),await r.keyboard("Compare oat proteins"),await r.click(t.getByRole("button",{name:"Send message"})),await f(a.onAction).toHaveBeenCalledWith("Send: Compare oat proteins")}},l={args:{state:"pending"},play:async({canvasElement:e,args:a})=>{await r.click(v(e).getByRole("button",{name:"Stop generation"})),await f(a.onAction).toHaveBeenCalledWith("Stop generation")}},u={args:{state:"submitting"}},g={args:{state:"disabled"}},h={args:{state:"uploading"}},b={play:async({canvasElement:e,args:a})=>{await r.click(v(e).getByRole("button",{name:/Attach context/i})),await f(a.onAction).toHaveBeenCalledWith("Open context search")}},y={parameters:{docs:{description:{story:"Attachment chips → named rich editor → left scope/context/example actions and right submit/stop action → disclaimer and keyboard-accessible guidance."}}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("textbox"));
    await userEvent.keyboard("Compare oat proteins");
    await userEvent.click(canvas.getByRole("button", {
      name: "Send message"
    }));
    await expect(args.onAction).toHaveBeenCalledWith("Send: Compare oat proteins");
  }
}`,...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    state: "pending"
  },
  play: async ({
    canvasElement,
    args
  }) => {
    await userEvent.click(within(canvasElement).getByRole("button", {
      name: "Stop generation"
    }));
    await expect(args.onAction).toHaveBeenCalledWith("Stop generation");
  }
}`,...l.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    state: "submitting"
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    state: "disabled"
  }
}`,...g.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    state: "uploading"
  }
}`,...h.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    await userEvent.click(within(canvasElement).getByRole("button", {
      name: /Attach context/i
    }));
    await expect(args.onAction).toHaveBeenCalledWith("Open context search");
  }
}`,...b.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Attachment chips → named rich editor → left scope/context/example actions and right submit/stop action → disclaimer and keyboard-accessible guidance."
      }
    }
  }
}`,...y.parameters?.docs?.source}}};const Me=["Playground","TypeAndSend","PendingStop","Submitting","Disabled","Uploading","ContextAction","Anatomy"];export{y as Anatomy,b as ContextAction,g as Disabled,l as PendingStop,d as Playground,u as Submitting,m as TypeAndSend,h as Uploading,Me as __namedExportsOrder,Le as default};
