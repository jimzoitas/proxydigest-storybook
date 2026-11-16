import{j as o,r as h,ax as T}from"./iframe-CNrmOxUU.js";import y from"./ScopedComposer.stories-nb0dF4qy.js";import{a as S,b as B,c as R,P as A}from"./prompt-input-EH8GeS26.js";import{B as E}from"./button-DCLvV-6D.js";import"./preload-helper-PPVm8Dsz.js";import"./ChatInput-BbBgRWCH.js";import"./AIComposer-CJWfXKJT.js";import"./sheet-BArGBHME.js";import"./overlay-dialog-D9Z2ASxw.js";import"./use-mobile-aXhyYgQ4.js";import"./message-square-CGWV-t_5.js";import"./chevron-right-DuVoHRiK.js";import"./layers-D5Dsx4Z9.js";import"./file-upload-Boy8PUO4.js";import"./composed-typography-C4xms17p.js";import"./arrow-up-right-Dph3hrwZ.js";import"./sparkles-Cgr13CWu.js";import"./square-D64j-InR.js";import"./loader-circle-CY8Ux3nL.js";import"./arrow-up-BGNlj2YI.js";import"./book-open-Dw13hY0n.js";import"./book-Dckz-iXF.js";import"./plus-Cnzk0n2E.js";import"./ChatInputWithAttachment-Dg4YtONH.js";import"./TiptapPromptInputTextarea-BiZ6hama.js";import"./index-BuDaNooc.js";import"./index-8A8rqLAX.js";import"./index.module-C6D1NF8y.js";import"./use-paginated-api-BzjgU8PC.js";import"./request-DvIYqf0n.js";import"./trackPosthogEvent-HA0W5N2Y.js";import"./jsonApiHandler-BmUvddsL.js";import"./SearchByConfig-B0JbrQf5.js";import"./apiUrl-BfsqMGkV.js";import"./FormulaMentionText-DD2T4JzE.js";import"./FormulaMentionInlineChip-BNby5z2u.js";import"./dialog-C48ISP_I.js";import"./badge-Dkeo1nUP.js";import"./accordion-CALr-DYO.js";import"./accordion-_PUOocUf.js";import"./useCollapsiblePanel-BLgqIzxM.js";import"./skeleton-15SZqd6J.js";import"./use-api-D7M6FYpK.js";import"./package-x-DHV9qLED.js";import"./ChatUploadConflictDialog-CUHFHF0p.js";import"./acceptedFileTypes-BiiB-6uY.js";import"./use-ai-assistant-helpers-B-VsSx8E.js";import"./aiAssistant.selectors-CpGzUKS-.js";import"./sliders-horizontal-qjN_Ysvp.js";import"./corner-down-right-sMmEW_Vt.js";import"./globe-CccJqWTF.js";import"./file-DBP4jNFV.js";import"./image-Djd8y7__.js";import"./file-spreadsheet-CBk139hv.js";import"./presentation-DBIkYw4z.js";import"./file-text-D-Ruufyw.js";import"./featureFlags-R30pJjMx.js";import"./use-current-module-Bhql0gO-.js";import"./use-route-formula-DPdE2SYh.js";import"./use-permissions-D2UHuFv0.js";import"./Indicator-Dxr9oOG7.js";import"./textarea-2pjUj096.js";const{expect:a,userEvent:n,within:x}=__STORYBOOK_MODULE_TEST__;function C({draft:t,placeholder:e,disabled:i,isLoading:s,actionsDisabled:g,maxHeight:w}){const[p,c]=h.useState(t),[v,b]=h.useState([]);h.useEffect(()=>{c(t),b([])},[t]);const f=()=>{i||s||g||!p.trim()||(b(P=>[...P,p]),c(""))};return o.jsxs("div",{className:"pf-story-prompt-input-preview",children:[o.jsxs(S,{value:p,onValueChange:c,onSubmit:f,disabled:i,isLoading:s,actionsDisabled:g,maxHeight:w,children:[o.jsx(B,{"aria-label":"Prompt",placeholder:e}),o.jsx(R,{children:o.jsx(A,{tooltip:"Submit your prompt",children:o.jsx(E,{type:"button",onClick:f,disabled:i||s||g||!p.trim(),children:s?"Generating":"Send"})})})]}),o.jsx("output",{"aria-label":"Submitted prompts","aria-live":"polite",children:v.length?v.join(" | "):"No local submissions"}),o.jsx(E,{variant:"outline",onClick:()=>{c(t),b([])},children:"Reset example"})]})}const Mt={title:"Components/ProxyAI/Prompt Input",id:"components-ai-conversation-prompt-input",component:C,tags:["autodocs"],args:{draft:"",placeholder:"Ask about your recipe",disabled:!1,isLoading:!1,actionsDisabled:!1,maxHeight:160},argTypes:{draft:{control:"text"},placeholder:{control:"text"},disabled:{control:"boolean"},isLoading:{control:"boolean"},actionsDisabled:{control:"boolean"},maxHeight:{control:{type:"range",min:60,max:320,step:20}}},parameters:{docs:{description:{component:"Compose PromptInput → PromptInputTextarea + PromptInputActions → PromptInputAction. Public root API: value/onValueChange (controlled; omit both for internal state), onSubmit, isLoading, disabled, actionsDisabled, maxHeight, className and children. Textarea accepts native textarea props and disableAutosize. Action takes tooltip, side and a real button child. Enter requests submission; Shift+Enter inserts a line break. **Host obligation:** validate empty text and guard submit while loading/disabled; isLoading alone does not block Enter. The playground draft is a fixture seed, synchronized when changed; Reset clears local submissions. No model or network request is made. Existing styling is retained; this page is not evidence of complete token migration."}}}},m={parameters:{docs:{description:{story:"Prompt Input supplies the lower-level editing context. The actual application presentation belongs to the shared <a href='./?path=/docs/components-proxy-ai-composer--docs' target='_top'>AI Composer</a>. The <a href='./?path=/docs/patterns-ai-scoped-composer--docs' target='_top'>Existing application composer</a> adds its real controller, rich editor and source actions; these primitive defaults remain available."}}},play:async({canvasElement:t})=>{const e=x(t),i=e.getByRole("textbox",{name:"Prompt"});await n.type(i,"Reduce sugar"),await n.keyboard("{Shift>}{Enter}{/Shift}Keep texture{Enter}"),await a(i).toHaveValue(""),await a(e.getByLabelText("Submitted prompts")).toHaveTextContent("Reduce sugar Keep texture"),await n.click(e.getByRole("button",{name:"Reset example"})),await a(e.getByLabelText("Submitted prompts")).toHaveTextContent("No local submissions")}},l={args:{draft:"Compare two ingredient options."}},d={args:{draft:"Waiting for a response",isLoading:!0},play:async({canvasElement:t})=>{const e=x(t);await n.click(e.getByRole("textbox",{name:"Prompt"})),await n.keyboard("{Enter}"),await a(e.getByLabelText("Submitted prompts")).toHaveTextContent("No local submissions"),await a(e.getByRole("button",{name:"Generating"})).toBeDisabled()}},u={args:{draft:"Submission unavailable",disabled:!0,actionsDisabled:!0},play:async({canvasElement:t})=>{await a(x(t).getByRole("textbox",{name:"Prompt"})).toBeDisabled()}},I=y.component,r={name:"Existing application",parameters:{...y.parameters,controls:{include:[]},docs:{story:{inline:!1,height:640},description:{story:"The Existing application composer, rendered from its production ChatInput composition with Tiptap, attachments and source actions."}}},render:()=>o.jsx(T,{value:"existing",children:o.jsx(I,{...y.args})}),play:async({canvasElement:t})=>{await a(await x(t).findByRole("textbox")).toBeVisible()}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
