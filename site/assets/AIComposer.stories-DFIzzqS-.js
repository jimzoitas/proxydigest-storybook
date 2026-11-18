import{j as n,a1 as N,r as c,aT as O,aU as U,aV as W,ax as $}from"./iframe-DtSphGVc.js";/* empty css                      */import{e as j,d as Y,a as J}from"./AIComposer-C4vLsv_b.js";import{B as Q}from"./button-fZ8R-AvC.js";import{P as X}from"./prompt-input-Ppo2LqLj.js";import{D as Z,a as ee,b as te,c as F}from"./dropdown-menu-A5VXVQeg.js";import{T as ne}from"./TiptapPromptInputTextarea-CqLyHAoy.js";import E from"./ScopedComposer.stories-CYKa_lNx.js";import"./preload-helper-PPVm8Dsz.js";import"./sheet-XDjP6Zxs.js";import"./overlay-dialog-C1iZUqKV.js";import"./use-mobile-1tRm5BE4.js";import"./message-square-Ch9vIuZD.js";import"./chevron-right-BQGQi5Mt.js";import"./layers-DWDYP9TM.js";import"./file-upload-DLZInfkA.js";import"./composed-typography-C2xltl5H.js";import"./arrow-up-right-6z7sDYWT.js";import"./sparkles-CQT1l3Kh.js";import"./square-BJ5BMcfW.js";import"./loader-circle-CKvt71yS.js";import"./arrow-up-4Y74wRAZ.js";import"./book-open-CX5GgdvW.js";import"./book-DZpU9TdD.js";import"./plus-B8P7xvWe.js";import"./Indicator-Bp04mC6S.js";import"./textarea-BpsJnVJj.js";import"./menu-DdGXGi9E.js";import"./Separator-zO4vqkbE.js";import"./stringifyLocale-BMPUsiav.js";import"./input-DyU61ZsC.js";import"./circle-Vcizducv.js";import"./index-tNC2NjUP.js";import"./index-BoWiSGFL.js";import"./index.module-DhLSCc3a.js";import"./use-paginated-api-CETwpK4W.js";import"./request-BGgcyMbJ.js";import"./trackPosthogEvent-CIJM7kpD.js";import"./jsonApiHandler-CZOkjcJ4.js";import"./SearchByConfig-mLaapiok.js";import"./apiUrl-BfsqMGkV.js";import"./FormulaMentionText-BkBfXY4I.js";import"./FormulaMentionInlineChip-tcdvj9Cf.js";import"./dialog-BC8ikXUj.js";import"./badge-DMHfI2ir.js";import"./accordion-DVah6sD4.js";import"./accordion-DNPPG7Rv.js";import"./useCollapsiblePanel-DXBRTza6.js";import"./skeleton-DVv_kbQS.js";import"./use-api-BdUxMEe8.js";import"./package-x-6lm1OMOy.js";import"./ChatInput-BXfXe1TA.js";import"./ChatInputWithAttachment-BlBcKGLm.js";import"./ChatUploadConflictDialog-Sz-8OQfs.js";import"./acceptedFileTypes-BiiB-6uY.js";import"./use-ai-assistant-helpers-C3pWSuIW.js";import"./aiAssistant.selectors-Ds7J7NY4.js";import"./sliders-horizontal-BwtY0hj6.js";import"./corner-down-right-cJFuF42Q.js";import"./globe-BAnkm5Dz.js";import"./file-IN3d2ymw.js";import"./image-jAJeSdNJ.js";import"./file-spreadsheet-DP-fmsHI.js";import"./presentation-KNte3Apo.js";import"./file-text-Cb9p1QMF.js";import"./featureFlags-R30pJjMx.js";import"./use-current-module-C0zEWomG.js";import"./use-route-formula-DVjJKrS4.js";import"./use-permissions-yp2pm-lK.js";const{expect:o,fn:P,userEvent:a,waitFor:oe,within:s}=__STORYBOOK_MODULE_TEST__;function ae(e){const{t}=N("assistant"),[m,C]=c.useState(e.value),[T,I]=c.useState(e.agent),[D,H]=c.useState(!1);c.useEffect(()=>I(e.agent),[e.agent]);const[r,p]=c.useState(e.attachmentState),[L,k]=c.useState("Recipe specification.pdf"),[z,i]=c.useState("No local action");c.useEffect(()=>{C(e.value),i("No local action")},[e.value]),c.useEffect(()=>{p(e.attachmentState),k("Recipe specification.pdf")},[e.attachmentState]);const q=e.submitDisabled||r==="pending"||r==="error",G=()=>{e.disabled||e.actionsDisabled||e.isLoading||q||!m.trim()&&r==="none"||(i(m||L),e.onSubmit?.(),C(""))},V=l=>{C(l),e.onValueChange(l)},K=r==="none"?[]:[{id:"sample-document",label:L,tone:r==="warning"?"warning":r==="error"?"error":"neutral",pending:r==="pending",status:r==="pending"?{label:"Uploading…"}:r==="error"?{label:"Retry",actionLabel:"Retry sample attachment",onAction:()=>{p("ready"),i("Local retry requested")}}:void 0,onRemove:()=>p("none"),removeLabel:"Remove sample attachment"}],M=e.leftAction==="none"?null:e.leftAction==="menu"?n.jsxs(Z,{children:[n.jsx(ee,{asChild:!0,children:n.jsx(Y,{kind:"context",label:"Context actions"})}),n.jsxs(te,{children:[n.jsx(F,{onSelect:()=>i("Attach action requested"),children:"Attach file"}),n.jsx(F,{onSelect:()=>i("Recipe action requested"),children:"View recipe"})]})]}):void 0,_=e.rightAction==="none"?null:e.rightAction==="custom"?n.jsx(X,{tooltip:"Review draft",children:n.jsx(Q,{variant:"secondary",size:"small",onClick:()=>i("Review requested"),children:"Review"})}):void 0;return n.jsxs("div",{className:"pf-story-wide-grid",children:[n.jsx(j,{value:m,onValueChange:V,onSubmit:G,contextAction:e.leftAction==="all"&&e.showContext?{label:"Add context",onClick:()=>i("Context action requested")}:void 0,attachmentAction:e.leftAction==="all"&&e.showAttachment||e.leftAction==="attach"?{label:"Attach files",onClick:()=>i("Attach action requested")}:void 0,suggestionsAction:e.leftAction==="all"&&e.showSuggestions?{label:"Prompt suggestions",active:D,onClick:()=>{H(!D),i("Prompt suggestions requested")}}:void 0,agentSelect:T!=="none"?{value:T,onValueChange:l=>{I(l),i(`Selected ${l}`)},label:"Select agent",groupLabel:"Agents",options:[{value:"formulation",label:"Formulation",icon:n.jsx(O,{})},{value:"idea",label:"Idea",icon:n.jsx(U,{})},{value:"regulatory",label:"Regulatory",icon:n.jsx(W,{})}]}:void 0,submitFill:e.submitFill,submitIconSize:e.submitIconSize,isPending:e.isPending,isSubmitting:e.isSubmitting,onCancel:()=>{e.onCancel?.(),i("Generation cancelled")},placeholder:e.placeholder,focusRequest:e.focusRequest,disabled:e.disabled,actionsDisabled:e.actionsDisabled,isLoading:e.isLoading,submitDisabled:q,editor:e.editorKind==="none"?null:e.editorKind==="rich"?n.jsx(ne,{"aria-label":e.placeholder,placeholder:e.placeholder,enableMentions:!1,focusRequest:e.focusRequest}):void 0,attachments:K,leftActions:M,rightActions:_,footer:e.showFooter?n.jsx("div",{"data-composer-fixture-footer":"",children:n.jsx(J,{guideLabel:"Formulation Guide",onGuideClick:()=>i("Guide requested"),children:t("chatInput.disclaimer")})}):void 0,drop:e.enableDrop?{accept:".pdf,.txt",title:t("chatInput.dropFilesTitle"),description:t("chatInput.dropFilesSubtitle"),onFilesAdded:l=>{l[0]&&(k(l[0].name),p("ready"),i("Local file selected; no upload performed"))}}:void 0}),n.jsx("output",{"aria-label":"Local composer action",children:z})]})}const ft={title:"Components/ProxyAI/AI Composer",id:"components-proxy-ai-composer",component:j,tags:["autodocs"],render:ae,args:{value:"",onValueChange:P(),onSubmit:P(),placeholder:"Ask Proxy AI…",editorKind:"plain",attachmentState:"none",leftAction:"all",showContext:!0,showAttachment:!0,showSuggestions:!0,agent:"formulation",submitFill:"solid",submitIconSize:"large",isPending:!1,isSubmitting:!1,rightAction:"default",showFooter:!0,enableDrop:!1,isLoading:!1,disabled:!1,actionsDisabled:!1,submitDisabled:!1,focusRequest:0},argTypes:{value:{control:"text",description:"Controlled value. The fixture owns the editable draft and synchronizes changes to this seed."},placeholder:{control:"text"},editorKind:{name:"Editor slot",control:"inline-radio",options:["plain","rich","none"]},attachmentState:{name:"Attachment",control:"select",options:["none","ready","pending","warning","error"]},leftAction:{name:"Left actions",control:"inline-radio",options:["all","none","attach","menu"]},showContext:{name:"Context button",control:"boolean"},showAttachment:{name:"Attachment button",control:"boolean"},showSuggestions:{name:"Suggestions button",control:"boolean"},agent:{name:"Selected agent",control:"select",options:["none","formulation","idea","regulatory"]},submitFill:{name:"Send fill",control:"inline-radio",options:["solid","gradient"]},submitIconSize:{name:"Send icon size",control:"inline-radio",options:["default","medium","large"]},isPending:{name:"Generating / stop",control:"boolean"},isSubmitting:{name:"Submitting",control:"boolean"},rightAction:{name:"Right actions",control:"inline-radio",options:["default","custom","none"]},showFooter:{name:"Footer slot",control:"boolean"},enableDrop:{name:"File drop",control:"boolean"},isLoading:{control:"boolean"},disabled:{control:"boolean"},actionsDisabled:{control:"boolean"},submitDisabled:{control:"boolean"},focusRequest:{control:{type:"number",min:0,step:1},description:"Increment to request focus on the default editor. A supplied editor owns its own focus contract."},onValueChange:{control:!1},onSubmit:{control:!1},onCancel:{control:!1},className:{control:!1}},parameters:{controls:{include:["value","placeholder","Editor slot","Attachment","Left actions","Context button","Attachment button","Suggestions button","Selected agent","Send fill","Send icon size","Generating / stop","Submitting","Right actions","Footer slot","File drop","isLoading","disabled","actionsDisabled","submitDisabled","focusRequest"]},docs:{description:{component:["The actual ProxyAI input component: prompt field, circular context/attachment/suggestions buttons, tinted agent selector, circular teal send/stop action and disclaimer. The app and this playground use the same shared parts. Prompt Input supplies the underlying editing context.",`## Customize at the component level
Use contextAction, attachmentAction, suggestionsAction and agentSelect data/callbacks to configure the default controls. The playground maps its visibility/agent selectors to these public props. submitFill selects solid teal or the existing AI gradient; submitIconSize uses the shared Button glyph sizes. AIComposerAction, AIComposerAgentSelect, AIComposerSubmit, AIComposerDisclaimer and AIComposerFrame are exported for application controllers that need to compose menus or upload triggers around the same presentation.`,`## Prompt field and slots
value/onValueChange are controlled. editor undefined uses the accessible shared plain textarea; a rich editor shares the PromptInput context and the component-owned field styling; null omits it. leftActions/rightActions undefined use configured controls; null omits the region; supplied content replaces it. footer accepts the shared AIComposerDisclaimer. Attachments supply stable id, label, optional icon/tone/pending/status/removal callbacks. No page or pattern CSS is required.`,`## Behavior and compatibility
The application keeps data, permissions, Redux, upload validation, mentions, API calls and draft clearing. Existing callbacks and slots remain supported. Enter requests submit; Shift+Enter adds a line. Hosts retain keyboard/transport eligibility guards. isLoading keeps its legacy disabled busy behavior; isSubmitting prevents duplicate sends; isPending with onCancel exposes Stop generation. Existing and Experimental compose their existing actions and menus from these components.`,`## Token ownership
Conversation owns the field, attachments and composition spacing; nested Button owns circle shape, icon sizing and solid/gradient fills; Select owns its AI trigger appearance; Typography and Menu retain their own categories. All use group → semantic → primitive tokens. The pattern composes these components and provides content/behavior only.`].join(`

`)}}}},d={},u={play:async({canvasElement:e})=>{const t=s(e),m=t.getByRole("textbox");await a.type(m,"Reduce sugar"),await a.keyboard("{Shift>}{Enter}{/Shift}Keep texture{Enter}"),await o(m).toHaveValue(""),await o(t.getByLabelText("Local composer action")).toHaveTextContent("Reduce sugar Keep texture")}},g={args:{value:"Review my recipe"},play:async({canvasElement:e})=>{const t=s(e);await a.click(t.getByRole("button",{name:"Add context"})),await a.click(t.getByRole("button",{name:"Attach files"})),await a.click(t.getByRole("button",{name:"Prompt suggestions"})),await a.click(t.getByRole("combobox",{name:"Select agent"})),await a.click(await s(document.body).findByRole("option",{name:"Regulatory"})),await o(t.getByRole("combobox",{name:"Select agent"})).toHaveTextContent("Regulatory"),await a.click(t.getByRole("button",{name:"Formulation Guide"})),await o(t.getByLabelText("Local composer action")).toHaveTextContent("Guide requested")}},h={args:{isPending:!0},play:async({canvasElement:e})=>{const t=s(e);await a.click(t.getByRole("button",{name:"Stop generation"})),await o(t.getByLabelText("Local composer action")).toHaveTextContent("Generation cancelled")}},b={args:{value:"Review my recipe",submitFill:"gradient",submitIconSize:"default"}},y={args:{editorKind:"rich",value:"Compare ingredient options"},play:async({canvasElement:e})=>{await o(s(e).getByRole("textbox")).toHaveAttribute("contenteditable","true")}},v={args:{value:"Review this document",attachmentState:"error"},play:async({canvasElement:e})=>{const t=s(e);await o(t.getByRole("button",{name:"Send message"})).toBeDisabled(),await a.click(t.getByRole("button",{name:"Retry sample attachment"})),await o(t.getByRole("button",{name:"Send message"})).toBeEnabled(),await a.click(t.getByRole("button",{name:"Remove sample attachment"})),await o(t.queryByText("Recipe specification.pdf")).not.toBeInTheDocument()}},w={args:{attachmentState:"pending",value:"Review the document"},play:async({canvasElement:e})=>{await o(s(e).getByRole("button",{name:"Send message"})).toBeDisabled()}},x={args:{value:"Draft retained",disabled:!0,actionsDisabled:!0},play:async({canvasElement:e})=>{await o(s(e).getByRole("textbox")).toBeDisabled()}},f={args:{value:"Waiting for response",isLoading:!0},play:async({canvasElement:e})=>{await o(s(e).getByRole("button",{name:"Waiting for response"})).toBeDisabled()}},S={args:{leftAction:"menu",rightAction:"custom",showFooter:!0},play:async({canvasElement:e})=>{const t=s(e);await a.click(t.getByRole("button",{name:"Context actions"})),await a.click(await s(document.body).findByRole("menuitem",{name:"View recipe"})),await o(t.getByLabelText("Local composer action")).toHaveTextContent("Recipe action requested"),await a.click(t.getByRole("button",{name:"Review"})),await o(t.getByLabelText("Local composer action")).toHaveTextContent("Review requested")}},A={args:{editorKind:"none",rightAction:"none",attachmentState:"ready",leftAction:"none"},play:async({canvasElement:e})=>{const t=s(e);await o(t.queryByRole("textbox")).not.toBeInTheDocument(),await o(t.queryByRole("button",{name:"Send message"})).not.toBeInTheDocument()}},R={args:{value:"Review this document",attachmentState:"ready",leftAction:"all",showContext:!0,showAttachment:!0,showSuggestions:!0,agent:"formulation",submitFill:"solid",submitIconSize:"large",isPending:!1,isSubmitting:!1,showFooter:!0}},ie=E.component,B={name:"Existing application",parameters:{...E.parameters,controls:{include:[]},docs:{story:{inline:!1,height:640},description:{story:"Actual ChatInput application wrapper with the existing rich editor, scoped actions and attachment/upload controller. It consumes AIComposer; this is not duplicated presentation."}}},render:()=>n.jsx($,{value:"existing",children:n.jsx(ie,{...E.args})}),play:async({canvasElement:e})=>{await oe(()=>{o(e.querySelector(".pf-ai-composer__root")).not.toBeNull()}),await o(await s(e).findByRole("textbox")).toBeVisible()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox");
    await userEvent.type(input, "Reduce sugar");
    await userEvent.keyboard("{Shift>}{Enter}{/Shift}Keep texture{Enter}");
    await expect(input).toHaveValue("");
    await expect(canvas.getByLabelText("Local composer action")).toHaveTextContent("Reduce sugar Keep texture");
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    value: "Review my recipe"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "Add context"
    }));
    await userEvent.click(canvas.getByRole("button", {
      name: "Attach files"
    }));
    await userEvent.click(canvas.getByRole("button", {
      name: "Prompt suggestions"
    }));
    await userEvent.click(canvas.getByRole("combobox", {
      name: "Select agent"
    }));
    await userEvent.click(await within(document.body).findByRole("option", {
      name: "Regulatory"
    }));
    await expect(canvas.getByRole("combobox", {
      name: "Select agent"
    })).toHaveTextContent("Regulatory");
    await userEvent.click(canvas.getByRole("button", {
      name: "Formulation Guide"
    }));
    await expect(canvas.getByLabelText("Local composer action")).toHaveTextContent("Guide requested");
  }
}`,...g.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    isPending: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "Stop generation"
    }));
    await expect(canvas.getByLabelText("Local composer action")).toHaveTextContent("Generation cancelled");
  }
}`,...h.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    value: "Review my recipe",
    submitFill: "gradient",
    submitIconSize: "default"
  }
}`,...b.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    editorKind: "rich",
    value: "Compare ingredient options"
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByRole("textbox")).toHaveAttribute("contenteditable", "true");
  }
}`,...y.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    value: "Review this document",
    attachmentState: "error"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("button", {
      name: "Send message"
    })).toBeDisabled();
    await userEvent.click(canvas.getByRole("button", {
      name: "Retry sample attachment"
    }));
    await expect(canvas.getByRole("button", {
      name: "Send message"
    })).toBeEnabled();
    await userEvent.click(canvas.getByRole("button", {
      name: "Remove sample attachment"
    }));
    await expect(canvas.queryByText("Recipe specification.pdf")).not.toBeInTheDocument();
  }
}`,...v.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    attachmentState: "pending",
    value: "Review the document"
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByRole("button", {
      name: "Send message"
    })).toBeDisabled();
  }
}`,...w.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    value: "Draft retained",
    disabled: true,
    actionsDisabled: true
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByRole("textbox")).toBeDisabled();
  }
}`,...x.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    value: "Waiting for response",
    isLoading: true
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByRole("button", {
      name: "Waiting for response"
    })).toBeDisabled();
  }
}`,...f.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    leftAction: "menu",
    rightAction: "custom",
    showFooter: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "Context actions"
    }));
    await userEvent.click(await within(document.body).findByRole("menuitem", {
      name: "View recipe"
    }));
    await expect(canvas.getByLabelText("Local composer action")).toHaveTextContent("Recipe action requested");
    await userEvent.click(canvas.getByRole("button", {
      name: "Review"
    }));
    await expect(canvas.getByLabelText("Local composer action")).toHaveTextContent("Review requested");
  }
}`,...S.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    editorKind: "none",
    rightAction: "none",
    attachmentState: "ready",
    leftAction: "none"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByRole("textbox")).not.toBeInTheDocument();
    await expect(canvas.queryByRole("button", {
      name: "Send message"
    })).not.toBeInTheDocument();
  }
}`,...A.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    value: "Review this document",
    attachmentState: "ready",
    leftAction: "all",
    showContext: true,
    showAttachment: true,
    showSuggestions: true,
    agent: "formulation",
    submitFill: "solid",
    submitIconSize: "large",
    isPending: false,
    isSubmitting: false,
    showFooter: true
  }
}`,...R.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: "Existing application",
  parameters: {
    ...ExistingApplicationMeta.parameters,
    controls: {
      include: []
    },
    docs: {
      story: {
        inline: false,
        height: 640
      },
      description: {
        story: "Actual ChatInput application wrapper with the existing rich editor, scoped actions and attachment/upload controller. It consumes AIComposer; this is not duplicated presentation."
      }
    }
  },
  render: () => <AppModeProvider value="existing">
      <ApplicationComposer {...ExistingApplicationMeta.args} />
    </AppModeProvider>,
  play: async ({
    canvasElement
  }) => {
    await waitFor(() => {
      expect(canvasElement.querySelector(".pf-ai-composer__root")).not.toBeNull();
    });
    await expect(await within(canvasElement).findByRole("textbox")).toBeVisible();
  }
}`,...B.parameters?.docs?.source}}};const St=["Playground","SubmitDraft","SharedControls","Generating","GradientSend","RichEditor","AttachmentRecovery","PendingAttachment","Disabled","Loading","CustomSlots","HiddenEditorAndAction","Anatomy","ExistingApplication"];export{R as Anatomy,v as AttachmentRecovery,S as CustomSlots,x as Disabled,B as ExistingApplication,h as Generating,b as GradientSend,A as HiddenEditorAndAction,f as Loading,w as PendingAttachment,d as Playground,y as RichEditor,g as SharedControls,u as SubmitDraft,St as __namedExportsOrder,ft as default};
