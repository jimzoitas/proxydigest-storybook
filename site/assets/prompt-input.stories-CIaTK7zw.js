import{j as o,r as h,ax as T}from"./iframe-BUYvqojb.js";import y from"./ScopedComposer.stories-3KgwjFSB.js";import{a as S,b as B,c as R,P as A}from"./prompt-input-Drr14PkY.js";import{B as E}from"./button-E1P9U0l7.js";import"./preload-helper-PPVm8Dsz.js";import"./ChatInput-BFv-wIbV.js";import"./AIComposer-YtgNQGEx.js";import"./sheet-BjvXOhzX.js";import"./overlay-dialog-DlAH9sob.js";import"./use-mobile-9YnURjwY.js";import"./message-square-D4noYE_t.js";import"./chevron-right-Bp52iU-K.js";import"./layers-CZD6EF1G.js";import"./file-upload-DXZy2fgy.js";import"./composed-typography-CteEaQGM.js";import"./arrow-up-right-CdLcjPfD.js";import"./sparkles-BTWPUFRp.js";import"./square-Cn5Yewdx.js";import"./loader-circle-DGnXu8Am.js";import"./arrow-up-CulU8AR7.js";import"./book-open-ByZDKZZ8.js";import"./book-o2efcHVa.js";import"./plus-BMhHet3E.js";import"./ChatInputWithAttachment-Cu_cLHe6.js";import"./TiptapPromptInputTextarea-Cz_7gcW4.js";import"./index-CuyevF2T.js";import"./index-DV0LoGgV.js";import"./index.module-Qu6aMwLF.js";import"./use-paginated-api-COkGw0O0.js";import"./request-Cx6cjtnx.js";import"./trackPosthogEvent-BPXpKr3I.js";import"./jsonApiHandler-MwxakBY5.js";import"./SearchByConfig-CShKys9V.js";import"./apiUrl-BfsqMGkV.js";import"./FormulaMentionText-BU8i2VXL.js";import"./FormulaMentionInlineChip-CP6wL38w.js";import"./dialog-CUkse23B.js";import"./badge-Cx_pE7N0.js";import"./accordion-BRDE0EQU.js";import"./accordion-QlntDXNi.js";import"./useCollapsiblePanel-DgktAVh1.js";import"./skeleton-svpF5_iz.js";import"./use-api-DfvOb9dr.js";import"./package-x-DyGR72Zp.js";import"./ChatUploadConflictDialog-BySSvhp_.js";import"./acceptedFileTypes-BiiB-6uY.js";import"./use-ai-assistant-helpers-Dj2pN6bK.js";import"./aiAssistant.selectors-C4zYpoFq.js";import"./sliders-horizontal-BnrwU97h.js";import"./corner-down-right-agohbotn.js";import"./globe-Dp-wYUxO.js";import"./file-BYc6Itv-.js";import"./image-C3s1ynqR.js";import"./file-spreadsheet-CQudGxal.js";import"./presentation-DK7nGQiR.js";import"./file-text-9dzXriBf.js";import"./featureFlags-R30pJjMx.js";import"./use-current-module-FCYziQxk.js";import"./use-route-formula-CXxqe3-C.js";import"./use-permissions-CdAjcutq.js";import"./Indicator-s8N6TCvb.js";import"./textarea-BfG51GQj.js";const{expect:a,userEvent:n,within:x}=__STORYBOOK_MODULE_TEST__;function C({draft:t,placeholder:e,disabled:i,isLoading:s,actionsDisabled:g,maxHeight:w}){const[p,c]=h.useState(t),[v,b]=h.useState([]);h.useEffect(()=>{c(t),b([])},[t]);const f=()=>{i||s||g||!p.trim()||(b(P=>[...P,p]),c(""))};return o.jsxs("div",{className:"pf-story-prompt-input-preview",children:[o.jsxs(S,{value:p,onValueChange:c,onSubmit:f,disabled:i,isLoading:s,actionsDisabled:g,maxHeight:w,children:[o.jsx(B,{"aria-label":"Prompt",placeholder:e}),o.jsx(R,{children:o.jsx(A,{tooltip:"Submit your prompt",children:o.jsx(E,{type:"button",onClick:f,disabled:i||s||g||!p.trim(),children:s?"Generating":"Send"})})})]}),o.jsx("output",{"aria-label":"Submitted prompts","aria-live":"polite",children:v.length?v.join(" | "):"No local submissions"}),o.jsx(E,{variant:"outline",onClick:()=>{c(t),b([])},children:"Reset example"})]})}const Mt={title:"Components/ProxyAI/Prompt Input",id:"components-ai-conversation-prompt-input",component:C,tags:["autodocs"],args:{draft:"",placeholder:"Ask about your recipe",disabled:!1,isLoading:!1,actionsDisabled:!1,maxHeight:160},argTypes:{draft:{control:"text"},placeholder:{control:"text"},disabled:{control:"boolean"},isLoading:{control:"boolean"},actionsDisabled:{control:"boolean"},maxHeight:{control:{type:"range",min:60,max:320,step:20}}},parameters:{docs:{description:{component:"Compose PromptInput → PromptInputTextarea + PromptInputActions → PromptInputAction. Public root API: value/onValueChange (controlled; omit both for internal state), onSubmit, isLoading, disabled, actionsDisabled, maxHeight, className and children. Textarea accepts native textarea props and disableAutosize. Action takes tooltip, side and a real button child. Enter requests submission; Shift+Enter inserts a line break. **Host obligation:** validate empty text and guard submit while loading/disabled; isLoading alone does not block Enter. The playground draft is a fixture seed, synchronized when changed; Reset clears local submissions. No model or network request is made. Existing styling is retained; this page is not evidence of complete token migration."}}}},m={parameters:{docs:{description:{story:"Prompt Input supplies the lower-level editing context. The actual application presentation belongs to the shared <a href='./?path=/docs/components-proxy-ai-composer--docs' target='_top'>AI Composer</a>. The <a href='./?path=/docs/patterns-ai-scoped-composer--docs' target='_top'>Existing application composer</a> adds its real controller, rich editor and source actions; these primitive defaults remain available."}}},play:async({canvasElement:t})=>{const e=x(t),i=e.getByRole("textbox",{name:"Prompt"});await n.type(i,"Reduce sugar"),await n.keyboard("{Shift>}{Enter}{/Shift}Keep texture{Enter}"),await a(i).toHaveValue(""),await a(e.getByLabelText("Submitted prompts")).toHaveTextContent("Reduce sugar Keep texture"),await n.click(e.getByRole("button",{name:"Reset example"})),await a(e.getByLabelText("Submitted prompts")).toHaveTextContent("No local submissions")}},l={args:{draft:"Compare two ingredient options."}},d={args:{draft:"Waiting for a response",isLoading:!0},play:async({canvasElement:t})=>{const e=x(t);await n.click(e.getByRole("textbox",{name:"Prompt"})),await n.keyboard("{Enter}"),await a(e.getByLabelText("Submitted prompts")).toHaveTextContent("No local submissions"),await a(e.getByRole("button",{name:"Generating"})).toBeDisabled()}},u={args:{draft:"Submission unavailable",disabled:!0,actionsDisabled:!0},play:async({canvasElement:t})=>{await a(x(t).getByRole("textbox",{name:"Prompt"})).toBeDisabled()}},I=y.component,r={name:"Existing application",parameters:{...y.parameters,controls:{include:[]},docs:{story:{inline:!1,height:640},description:{story:"The Existing application composer, rendered from its production ChatInput composition with Tiptap, attachments and source actions."}}},render:()=>o.jsx(T,{value:"existing",children:o.jsx(I,{...y.args})}),play:async({canvasElement:t})=>{await a(await x(t).findByRole("textbox")).toBeVisible()}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
