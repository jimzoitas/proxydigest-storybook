import{j as o,r as h,ax as T}from"./iframe-Dl1lDpzy.js";import y from"./ScopedComposer.stories-DRrj-u4L.js";import{a as S,b as B,c as R,P as A}from"./prompt-input-DT6yLGch.js";import{B as E}from"./button-BSELBa7P.js";import"./preload-helper-PPVm8Dsz.js";import"./ChatInput-DH5PGLHl.js";import"./AIComposer-DOSqBxNu.js";import"./sheet-BXvHeCVK.js";import"./overlay-dialog-BFwsuOBu.js";import"./use-mobile-9rIIVi9O.js";import"./message-square-B11qfzk-.js";import"./chevron-right-BoGOSJYF.js";import"./layers-BthGqzMB.js";import"./file-upload-DXL6MHYm.js";import"./composed-typography-BakEe9F7.js";import"./arrow-up-right-D7ECQk3z.js";import"./sparkles-CxIusHsX.js";import"./square-CyUSMXHH.js";import"./loader-circle-Nde9cJwr.js";import"./arrow-up-Bt_x70qJ.js";import"./book-open-BhWX7se3.js";import"./book-DPlGsCzF.js";import"./plus-DHbYhL9E.js";import"./ChatInputWithAttachment-B1GSo9hv.js";import"./TiptapPromptInputTextarea-DsXajhbi.js";import"./index-C0FqXvCU.js";import"./index-uzqOg08j.js";import"./index.module-CdUWkv7M.js";import"./use-paginated-api-c6Wt70I-.js";import"./request-DDKV_C2H.js";import"./trackPosthogEvent-D6UqhNws.js";import"./jsonApiHandler-C0lzjZUC.js";import"./SearchByConfig-CgyE-QPn.js";import"./apiUrl-BfsqMGkV.js";import"./FormulaMentionText-BDoUyun6.js";import"./FormulaMentionInlineChip-CAsoxkaB.js";import"./dialog-Bc3pQdT_.js";import"./badge-C_gh9Fxq.js";import"./accordion-Xj1014La.js";import"./accordion-DObkRNFr.js";import"./useCollapsiblePanel-B_jgOLxt.js";import"./skeleton-Bv6B6lMS.js";import"./use-api-r7lGeUwD.js";import"./package-x-2EqatsH3.js";import"./ChatUploadConflictDialog-Dh3YSuSz.js";import"./acceptedFileTypes-BiiB-6uY.js";import"./use-ai-assistant-helpers-Db1eMsV9.js";import"./aiAssistant.selectors-Th96TdA2.js";import"./sliders-horizontal-dR8pT1Is.js";import"./corner-down-right-Cmrkxtkx.js";import"./globe-vJ_Zbxdi.js";import"./file-B55SX_8J.js";import"./image-C-QqJ3I6.js";import"./file-spreadsheet-Bx-kTHzq.js";import"./presentation-9_gfA1Br.js";import"./file-text-CUeLzS-r.js";import"./featureFlags-R30pJjMx.js";import"./use-current-module-DaOuEhve.js";import"./use-route-formula-Cc2zcOMi.js";import"./use-permissions-Dn-YEyIP.js";import"./Indicator-B4a0lBmn.js";import"./textarea-rhsJmV8-.js";const{expect:a,userEvent:n,within:x}=__STORYBOOK_MODULE_TEST__;function C({draft:t,placeholder:e,disabled:i,isLoading:s,actionsDisabled:g,maxHeight:w}){const[p,c]=h.useState(t),[v,b]=h.useState([]);h.useEffect(()=>{c(t),b([])},[t]);const f=()=>{i||s||g||!p.trim()||(b(P=>[...P,p]),c(""))};return o.jsxs("div",{className:"pf-story-prompt-input-preview",children:[o.jsxs(S,{value:p,onValueChange:c,onSubmit:f,disabled:i,isLoading:s,actionsDisabled:g,maxHeight:w,children:[o.jsx(B,{"aria-label":"Prompt",placeholder:e}),o.jsx(R,{children:o.jsx(A,{tooltip:"Submit your prompt",children:o.jsx(E,{type:"button",onClick:f,disabled:i||s||g||!p.trim(),children:s?"Generating":"Send"})})})]}),o.jsx("output",{"aria-label":"Submitted prompts","aria-live":"polite",children:v.length?v.join(" | "):"No local submissions"}),o.jsx(E,{variant:"outline",onClick:()=>{c(t),b([])},children:"Reset example"})]})}const Mt={title:"Components/ProxyAI/Prompt Input",id:"components-ai-conversation-prompt-input",component:C,tags:["autodocs"],args:{draft:"",placeholder:"Ask about your recipe",disabled:!1,isLoading:!1,actionsDisabled:!1,maxHeight:160},argTypes:{draft:{control:"text"},placeholder:{control:"text"},disabled:{control:"boolean"},isLoading:{control:"boolean"},actionsDisabled:{control:"boolean"},maxHeight:{control:{type:"range",min:60,max:320,step:20}}},parameters:{docs:{description:{component:"Compose PromptInput → PromptInputTextarea + PromptInputActions → PromptInputAction. Public root API: value/onValueChange (controlled; omit both for internal state), onSubmit, isLoading, disabled, actionsDisabled, maxHeight, className and children. Textarea accepts native textarea props and disableAutosize. Action takes tooltip, side and a real button child. Enter requests submission; Shift+Enter inserts a line break. **Host obligation:** validate empty text and guard submit while loading/disabled; isLoading alone does not block Enter. The playground draft is a fixture seed, synchronized when changed; Reset clears local submissions. No model or network request is made. Existing styling is retained; this page is not evidence of complete token migration."}}}},m={parameters:{docs:{description:{story:"Prompt Input supplies the lower-level editing context. The actual application presentation belongs to the shared <a href='./?path=/docs/components-proxy-ai-composer--docs' target='_top'>AI Composer</a>. The <a href='./?path=/docs/patterns-ai-scoped-composer--docs' target='_top'>Existing application composer</a> adds its real controller, rich editor and source actions; these primitive defaults remain available."}}},play:async({canvasElement:t})=>{const e=x(t),i=e.getByRole("textbox",{name:"Prompt"});await n.type(i,"Reduce sugar"),await n.keyboard("{Shift>}{Enter}{/Shift}Keep texture{Enter}"),await a(i).toHaveValue(""),await a(e.getByLabelText("Submitted prompts")).toHaveTextContent("Reduce sugar Keep texture"),await n.click(e.getByRole("button",{name:"Reset example"})),await a(e.getByLabelText("Submitted prompts")).toHaveTextContent("No local submissions")}},l={args:{draft:"Compare two ingredient options."}},d={args:{draft:"Waiting for a response",isLoading:!0},play:async({canvasElement:t})=>{const e=x(t);await n.click(e.getByRole("textbox",{name:"Prompt"})),await n.keyboard("{Enter}"),await a(e.getByLabelText("Submitted prompts")).toHaveTextContent("No local submissions"),await a(e.getByRole("button",{name:"Generating"})).toBeDisabled()}},u={args:{draft:"Submission unavailable",disabled:!0,actionsDisabled:!0},play:async({canvasElement:t})=>{await a(x(t).getByRole("textbox",{name:"Prompt"})).toBeDisabled()}},I=y.component,r={name:"Existing application",parameters:{...y.parameters,controls:{include:[]},docs:{story:{inline:!1,height:640},description:{story:"The Existing application composer, rendered from its production ChatInput composition with Tiptap, attachments and source actions."}}},render:()=>o.jsx(T,{value:"existing",children:o.jsx(I,{...y.args})}),play:async({canvasElement:t})=>{await a(await x(t).findByRole("textbox")).toBeVisible()}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
