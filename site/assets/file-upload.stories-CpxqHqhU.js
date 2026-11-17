import{j as e,r as x,ax as f}from"./iframe-BUYvqojb.js";import m from"./ScopedComposer.stories-3KgwjFSB.js";import{a as y,F as E,b as w}from"./file-upload-DXZy2fgy.js";import{B as u}from"./button-E1P9U0l7.js";import"./preload-helper-PPVm8Dsz.js";import"./ChatInput-BFv-wIbV.js";import"./AIComposer-YtgNQGEx.js";import"./sheet-BjvXOhzX.js";import"./overlay-dialog-DlAH9sob.js";import"./use-mobile-9YnURjwY.js";import"./message-square-D4noYE_t.js";import"./chevron-right-Bp52iU-K.js";import"./layers-CZD6EF1G.js";import"./prompt-input-Drr14PkY.js";import"./textarea-BfG51GQj.js";import"./composed-typography-CteEaQGM.js";import"./arrow-up-right-CdLcjPfD.js";import"./sparkles-BTWPUFRp.js";import"./square-Cn5Yewdx.js";import"./loader-circle-DGnXu8Am.js";import"./arrow-up-CulU8AR7.js";import"./book-open-ByZDKZZ8.js";import"./book-o2efcHVa.js";import"./plus-BMhHet3E.js";import"./ChatInputWithAttachment-Cu_cLHe6.js";import"./TiptapPromptInputTextarea-Cz_7gcW4.js";import"./index-CuyevF2T.js";import"./index-DV0LoGgV.js";import"./index.module-Qu6aMwLF.js";import"./use-paginated-api-COkGw0O0.js";import"./request-Cx6cjtnx.js";import"./trackPosthogEvent-BPXpKr3I.js";import"./jsonApiHandler-MwxakBY5.js";import"./SearchByConfig-CShKys9V.js";import"./apiUrl-BfsqMGkV.js";import"./FormulaMentionText-BU8i2VXL.js";import"./FormulaMentionInlineChip-CP6wL38w.js";import"./dialog-CUkse23B.js";import"./badge-Cx_pE7N0.js";import"./accordion-BRDE0EQU.js";import"./accordion-QlntDXNi.js";import"./useCollapsiblePanel-DgktAVh1.js";import"./skeleton-svpF5_iz.js";import"./use-api-DfvOb9dr.js";import"./package-x-DyGR72Zp.js";import"./ChatUploadConflictDialog-BySSvhp_.js";import"./acceptedFileTypes-BiiB-6uY.js";import"./use-ai-assistant-helpers-Dj2pN6bK.js";import"./aiAssistant.selectors-C4zYpoFq.js";import"./sliders-horizontal-BnrwU97h.js";import"./corner-down-right-agohbotn.js";import"./globe-Dp-wYUxO.js";import"./file-BYc6Itv-.js";import"./image-C3s1ynqR.js";import"./file-spreadsheet-CQudGxal.js";import"./presentation-DK7nGQiR.js";import"./file-text-9dzXriBf.js";import"./featureFlags-R30pJjMx.js";import"./use-current-module-FCYziQxk.js";import"./use-route-formula-CXxqe3-C.js";import"./use-permissions-CdAjcutq.js";import"./Indicator-s8N6TCvb.js";const{expect:l,userEvent:h,within:d}=__STORYBOOK_MODULE_TEST__;function v(t){const[i,a]=x.useState([]);return e.jsxs("div",{className:"pf-story-file-upload-preview",children:[e.jsxs(y,{...t,onFilesAdded:c=>a(g=>[...g,...c]),children:[e.jsx(E,{asChild:!0,children:e.jsx(u,{children:"Select local files"})}),e.jsx(w,{children:e.jsx("p",{children:"Drop files to attach locally"})})]}),e.jsx("output",{"aria-label":"Selected files",children:i.length?i.map(c=>c.name).join(", "):"No files selected"}),e.jsx(u,{variant:"outline",onClick:()=>a([]),children:"Clear local files"})]})}const ke={title:"Components/ProxyAI/File Attachment",id:"components-ai-conversation-file-attachment",component:v,tags:["autodocs"],args:{multiple:!0,accept:".txt,.pdf",disabled:!1},argTypes:{multiple:{control:"boolean"},accept:{control:"text"},disabled:{control:"boolean"}},parameters:{docs:{story:{inline:!1,height:"260px"},description:{component:"FileUpload accepts onFilesAdded(File[]), multiple, accept, disabled and children. FileUploadTrigger opens its hidden native input; asChild requires an interactive child. FileUploadContent is a page-wide overlay for real file drags only; internal navigation, text, and link drags remain with their own targets. This story is isolated in an iframe because the real component attaches window drag handlers; multiple instances must not compete on the same page. It ignores drops inside role=dialog. accept is a picker hint, not validation for dragged files. Host code owns file type/size checks, deduplication, progress, upload and errors. Selection here stores File objects locally and never uploads them."}}}},r={parameters:{docs:{description:{story:"This preview isolates the shared file-selection parts. For the actual composed application appearance, open <a href='./?path=/docs/patterns-ai-scoped-composer--docs' target='_top'>Existing application composer and attachments</a>. That example renders the production host and its real nested components; these primitive defaults are retained here."}}},play:async({canvasElement:t})=>{const i=d(t),a=t.querySelector("input[type=file]");if(!a)throw new Error("Expected actual file input");await h.upload(a,new File(["local"],"recipe.txt",{type:"text/plain"})),await l(i.getByLabelText("Selected files")).toHaveTextContent("recipe.txt"),await h.click(i.getByRole("button",{name:"Clear local files"})),await l(i.getByLabelText("Selected files")).toHaveTextContent("No files selected")}},n={args:{multiple:!1}},s={args:{accept:"image/*"}},p={args:{disabled:!0},play:async({canvasElement:t})=>{await l(d(t).getByRole("button",{name:"Select local files"})).toBeDisabled()}},b=m.component,o={name:"Existing application",parameters:{...m.parameters,controls:{include:[]},docs:{story:{inline:!1,height:640},description:{story:"The Existing application attachment/composer composition. File selection and document/reference actions keep their real shared implementations."}}},render:()=>e.jsx(f,{value:"existing",children:e.jsx(b,{...m.args})}),play:async({canvasElement:t})=>{await l(await d(t).findByRole("textbox")).toBeVisible()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "This preview isolates the shared file-selection parts. For the actual composed application appearance, open <a href='./?path=/docs/patterns-ai-scoped-composer--docs' target='_top'>Existing application composer and attachments</a>. That example renders the production host and its real nested components; these primitive defaults are retained here."
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    const input = canvasElement.querySelector<HTMLInputElement>("input[type=file]");
    if (!input) throw new Error("Expected actual file input");
    await userEvent.upload(input, new File(["local"], "recipe.txt", {
      type: "text/plain"
    }));
    await expect(c.getByLabelText("Selected files")).toHaveTextContent("recipe.txt");
    await userEvent.click(c.getByRole("button", {
      name: "Clear local files"
    }));
    await expect(c.getByLabelText("Selected files")).toHaveTextContent("No files selected");
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    multiple: false
  }
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    accept: "image/*"
  }
}`,...s.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByRole("button", {
      name: "Select local files"
    })).toBeDisabled();
  }
}`,...p.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
        story: "The Existing application attachment/composer composition. File selection and document/reference actions keep their real shared implementations."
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
}`,...o.parameters?.docs?.source},description:{story:"The production fixture is shared, rather than reimplementing its host or styling.",...o.parameters?.docs?.description}}};const Re=["Playground","SingleFile","Images","Disabled","ExistingApplication"];export{p as Disabled,o as ExistingApplication,s as Images,r as Playground,n as SingleFile,Re as __namedExportsOrder,ke as default};
