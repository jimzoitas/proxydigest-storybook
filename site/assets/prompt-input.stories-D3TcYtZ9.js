import{j as o,r as h,ax as T}from"./iframe-DtSphGVc.js";import y from"./ScopedComposer.stories-CYKa_lNx.js";import{a as S,b as B,c as R,P as A}from"./prompt-input-Ppo2LqLj.js";import{B as E}from"./button-fZ8R-AvC.js";import"./preload-helper-PPVm8Dsz.js";import"./ChatInput-BXfXe1TA.js";import"./AIComposer-C4vLsv_b.js";import"./sheet-XDjP6Zxs.js";import"./overlay-dialog-C1iZUqKV.js";import"./use-mobile-1tRm5BE4.js";import"./message-square-Ch9vIuZD.js";import"./chevron-right-BQGQi5Mt.js";import"./layers-DWDYP9TM.js";import"./file-upload-DLZInfkA.js";import"./composed-typography-C2xltl5H.js";import"./arrow-up-right-6z7sDYWT.js";import"./sparkles-CQT1l3Kh.js";import"./square-BJ5BMcfW.js";import"./loader-circle-CKvt71yS.js";import"./arrow-up-4Y74wRAZ.js";import"./book-open-CX5GgdvW.js";import"./book-DZpU9TdD.js";import"./plus-B8P7xvWe.js";import"./ChatInputWithAttachment-BlBcKGLm.js";import"./TiptapPromptInputTextarea-CqLyHAoy.js";import"./index-tNC2NjUP.js";import"./index-BoWiSGFL.js";import"./index.module-DhLSCc3a.js";import"./use-paginated-api-CETwpK4W.js";import"./request-BGgcyMbJ.js";import"./trackPosthogEvent-CIJM7kpD.js";import"./jsonApiHandler-CZOkjcJ4.js";import"./SearchByConfig-mLaapiok.js";import"./apiUrl-BfsqMGkV.js";import"./FormulaMentionText-BkBfXY4I.js";import"./FormulaMentionInlineChip-tcdvj9Cf.js";import"./dialog-BC8ikXUj.js";import"./badge-DMHfI2ir.js";import"./accordion-DVah6sD4.js";import"./accordion-DNPPG7Rv.js";import"./useCollapsiblePanel-DXBRTza6.js";import"./skeleton-DVv_kbQS.js";import"./use-api-BdUxMEe8.js";import"./package-x-6lm1OMOy.js";import"./ChatUploadConflictDialog-Sz-8OQfs.js";import"./acceptedFileTypes-BiiB-6uY.js";import"./use-ai-assistant-helpers-C3pWSuIW.js";import"./aiAssistant.selectors-Ds7J7NY4.js";import"./sliders-horizontal-BwtY0hj6.js";import"./corner-down-right-cJFuF42Q.js";import"./globe-BAnkm5Dz.js";import"./file-IN3d2ymw.js";import"./image-jAJeSdNJ.js";import"./file-spreadsheet-DP-fmsHI.js";import"./presentation-KNte3Apo.js";import"./file-text-Cb9p1QMF.js";import"./featureFlags-R30pJjMx.js";import"./use-current-module-C0zEWomG.js";import"./use-route-formula-DVjJKrS4.js";import"./use-permissions-yp2pm-lK.js";import"./Indicator-Bp04mC6S.js";import"./textarea-BpsJnVJj.js";const{expect:a,userEvent:n,within:x}=__STORYBOOK_MODULE_TEST__;function C({draft:t,placeholder:e,disabled:i,isLoading:s,actionsDisabled:g,maxHeight:w}){const[p,c]=h.useState(t),[v,b]=h.useState([]);h.useEffect(()=>{c(t),b([])},[t]);const f=()=>{i||s||g||!p.trim()||(b(P=>[...P,p]),c(""))};return o.jsxs("div",{className:"pf-story-prompt-input-preview",children:[o.jsxs(S,{value:p,onValueChange:c,onSubmit:f,disabled:i,isLoading:s,actionsDisabled:g,maxHeight:w,children:[o.jsx(B,{"aria-label":"Prompt",placeholder:e}),o.jsx(R,{children:o.jsx(A,{tooltip:"Submit your prompt",children:o.jsx(E,{type:"button",onClick:f,disabled:i||s||g||!p.trim(),children:s?"Generating":"Send"})})})]}),o.jsx("output",{"aria-label":"Submitted prompts","aria-live":"polite",children:v.length?v.join(" | "):"No local submissions"}),o.jsx(E,{variant:"outline",onClick:()=>{c(t),b([])},children:"Reset example"})]})}const Mt={title:"Components/ProxyAI/Prompt Input",id:"components-ai-conversation-prompt-input",component:C,tags:["autodocs"],args:{draft:"",placeholder:"Ask about your recipe",disabled:!1,isLoading:!1,actionsDisabled:!1,maxHeight:160},argTypes:{draft:{control:"text"},placeholder:{control:"text"},disabled:{control:"boolean"},isLoading:{control:"boolean"},actionsDisabled:{control:"boolean"},maxHeight:{control:{type:"range",min:60,max:320,step:20}}},parameters:{docs:{description:{component:"Compose PromptInput → PromptInputTextarea + PromptInputActions → PromptInputAction. Public root API: value/onValueChange (controlled; omit both for internal state), onSubmit, isLoading, disabled, actionsDisabled, maxHeight, className and children. Textarea accepts native textarea props and disableAutosize. Action takes tooltip, side and a real button child. Enter requests submission; Shift+Enter inserts a line break. **Host obligation:** validate empty text and guard submit while loading/disabled; isLoading alone does not block Enter. The playground draft is a fixture seed, synchronized when changed; Reset clears local submissions. No model or network request is made. Existing styling is retained; this page is not evidence of complete token migration."}}}},m={parameters:{docs:{description:{story:"Prompt Input supplies the lower-level editing context. The actual application presentation belongs to the shared <a href='./?path=/docs/components-proxy-ai-composer--docs' target='_top'>AI Composer</a>. The <a href='./?path=/docs/patterns-ai-scoped-composer--docs' target='_top'>Existing application composer</a> adds its real controller, rich editor and source actions; these primitive defaults remain available."}}},play:async({canvasElement:t})=>{const e=x(t),i=e.getByRole("textbox",{name:"Prompt"});await n.type(i,"Reduce sugar"),await n.keyboard("{Shift>}{Enter}{/Shift}Keep texture{Enter}"),await a(i).toHaveValue(""),await a(e.getByLabelText("Submitted prompts")).toHaveTextContent("Reduce sugar Keep texture"),await n.click(e.getByRole("button",{name:"Reset example"})),await a(e.getByLabelText("Submitted prompts")).toHaveTextContent("No local submissions")}},l={args:{draft:"Compare two ingredient options."}},d={args:{draft:"Waiting for a response",isLoading:!0},play:async({canvasElement:t})=>{const e=x(t);await n.click(e.getByRole("textbox",{name:"Prompt"})),await n.keyboard("{Enter}"),await a(e.getByLabelText("Submitted prompts")).toHaveTextContent("No local submissions"),await a(e.getByRole("button",{name:"Generating"})).toBeDisabled()}},u={args:{draft:"Submission unavailable",disabled:!0,actionsDisabled:!0},play:async({canvasElement:t})=>{await a(x(t).getByRole("textbox",{name:"Prompt"})).toBeDisabled()}},I=y.component,r={name:"Existing application",parameters:{...y.parameters,controls:{include:[]},docs:{story:{inline:!1,height:640},description:{story:"The Existing application composer, rendered from its production ChatInput composition with Tiptap, attachments and source actions."}}},render:()=>o.jsx(T,{value:"existing",children:o.jsx(I,{...y.args})}),play:async({canvasElement:t})=>{await a(await x(t).findByRole("textbox")).toBeVisible()}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Prompt Input supplies the lower-level editing context. The actual application presentation belongs to the shared <a href='./?path=/docs/components-proxy-ai-composer--docs' target='_top'>AI Composer</a>. The <a href='./?path=/docs/patterns-ai-scoped-composer--docs' target='_top'>Existing application composer</a> adds its real controller, rich editor and source actions; these primitive defaults remain available."
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    const input = c.getByRole("textbox", {
      name: "Prompt"
    });
    await userEvent.type(input, "Reduce sugar");
    await userEvent.keyboard("{Shift>}{Enter}{/Shift}Keep texture{Enter}");
    await expect(input).toHaveValue("");
    await expect(c.getByLabelText("Submitted prompts")).toHaveTextContent("Reduce sugar Keep texture");
    await userEvent.click(c.getByRole("button", {
      name: "Reset example"
    }));
    await expect(c.getByLabelText("Submitted prompts")).toHaveTextContent("No local submissions");
  }
}`,...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    draft: "Compare two ingredient options."
  }
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    draft: "Waiting for a response",
    isLoading: true
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole("textbox", {
      name: "Prompt"
    }));
    await userEvent.keyboard("{Enter}");
    await expect(c.getByLabelText("Submitted prompts")).toHaveTextContent("No local submissions");
    await expect(c.getByRole("button", {
      name: "Generating"
    })).toBeDisabled();
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    draft: "Submission unavailable",
    disabled: true,
    actionsDisabled: true
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByRole("textbox", {
      name: "Prompt"
    })).toBeDisabled();
  }
}`,...u.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
        story: "The Existing application composer, rendered from its production ChatInput composition with Tiptap, attachments and source actions."
      }
    }
  },
  render: () => <AppModeProvider value="existing">
      <ExistingApplicationExample {...ExistingApplicationMeta.args} />
    </AppModeProvider>,
  play: async ({
    canvasElement
  }) => {
    await expect(await within(canvasElement).findByRole("textbox")).toBeVisible();
  }
}`,...r.parameters?.docs?.source},description:{story:"The production fixture is shared, rather than reimplementing its host or styling.",...r.parameters?.docs?.description}}};const Kt=["Playground","Prefilled","Loading","Disabled","ExistingApplication"];export{u as Disabled,r as ExistingApplication,d as Loading,m as Playground,l as Prefilled,Kt as __namedExportsOrder,Mt as default};
