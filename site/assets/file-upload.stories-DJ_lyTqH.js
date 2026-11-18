import{j as e,r as x,ax as f}from"./iframe-BPqeFqF_.js";import m from"./ScopedComposer.stories-IZQjmCve.js";import{a as y,F as E,b as w}from"./file-upload-D3fImp5M.js";import{B as u}from"./button-CY8j4oTw.js";import"./preload-helper-PPVm8Dsz.js";import"./ChatInput-CNLu1ec9.js";import"./AIComposer-BXaSjtTk.js";import"./sheet-DvHAUoAm.js";import"./overlay-dialog-9d4oFPMz.js";import"./use-mobile-DD1_lPiH.js";import"./message-square-DOyUlF_a.js";import"./chevron-right-Cjk-HvYK.js";import"./layers-C51lkqp0.js";import"./prompt-input-DiV4rhsc.js";import"./textarea-BRyeuo5x.js";import"./composed-typography-BVYc5ruV.js";import"./arrow-up-right-_2AcwrF7.js";import"./sparkles-J3u52tlJ.js";import"./square-f2L8dpJ6.js";import"./loader-circle-Di0UvZN9.js";import"./arrow-up-CKEF8_eA.js";import"./book-open-Bd0jE3vd.js";import"./book-BvsMoj6Y.js";import"./plus-CjOgBVVM.js";import"./ChatInputWithAttachment-CoORVmnT.js";import"./TiptapPromptInputTextarea-prjiUU8o.js";import"./index-D0zV9eE5.js";import"./index-Dlc81ePG.js";import"./index.module-LPyEgvGY.js";import"./use-paginated-api-DgHVlMHg.js";import"./request-BlNulcuR.js";import"./trackPosthogEvent-C_oLLfZ-.js";import"./jsonApiHandler-6W8_Y-SW.js";import"./SearchByConfig-aA8UqXHt.js";import"./apiUrl-BfsqMGkV.js";import"./FormulaMentionText-BtVvwntw.js";import"./FormulaMentionInlineChip-DzZxnir8.js";import"./dialog-C3j1F8hO.js";import"./badge-h-1BWkpz.js";import"./accordion-d8bSI3UL.js";import"./accordion-B5M3HWOz.js";import"./useCollapsiblePanel-By72snYP.js";import"./skeleton-Bqtcu_hj.js";import"./use-api-Db4IxWsz.js";import"./package-x-DvnB3Gp2.js";import"./ChatUploadConflictDialog-gxa1cVWS.js";import"./acceptedFileTypes-BiiB-6uY.js";import"./use-ai-assistant-helpers-F9_mgKxL.js";import"./aiAssistant.selectors-D08BcPCy.js";import"./sliders-horizontal-CZ3mIGML.js";import"./corner-down-right-B71Y8_ji.js";import"./globe-BESuSy-p.js";import"./file-CADDsBoL.js";import"./image-CVRxk23k.js";import"./file-spreadsheet-DiazMLTE.js";import"./presentation-ChaSRF8N.js";import"./file-text-DwkB-962.js";import"./featureFlags-R30pJjMx.js";import"./use-current-module-BvSGjL3H.js";import"./use-route-formula-BgeHGKj3.js";import"./use-permissions-7WqPmVNE.js";import"./Indicator-D-WhyHdK.js";const{expect:l,userEvent:h,within:d}=__STORYBOOK_MODULE_TEST__;function v(t){const[i,a]=x.useState([]);return e.jsxs("div",{className:"pf-story-file-upload-preview",children:[e.jsxs(y,{...t,onFilesAdded:c=>a(g=>[...g,...c]),children:[e.jsx(E,{asChild:!0,children:e.jsx(u,{children:"Select local files"})}),e.jsx(w,{children:e.jsx("p",{children:"Drop files to attach locally"})})]}),e.jsx("output",{"aria-label":"Selected files",children:i.length?i.map(c=>c.name).join(", "):"No files selected"}),e.jsx(u,{variant:"outline",onClick:()=>a([]),children:"Clear local files"})]})}const ke={title:"Components/ProxyAI/File Attachment",id:"components-ai-conversation-file-attachment",component:v,tags:["autodocs"],args:{multiple:!0,accept:".txt,.pdf",disabled:!1},argTypes:{multiple:{control:"boolean"},accept:{control:"text"},disabled:{control:"boolean"}},parameters:{docs:{story:{inline:!1,height:"260px"},description:{component:"FileUpload accepts onFilesAdded(File[]), multiple, accept, disabled and children. FileUploadTrigger opens its hidden native input; asChild requires an interactive child. FileUploadContent is a page-wide overlay for real file drags only; internal navigation, text, and link drags remain with their own targets. This story is isolated in an iframe because the real component attaches window drag handlers; multiple instances must not compete on the same page. It ignores drops inside role=dialog. accept is a picker hint, not validation for dragged files. Host code owns file type/size checks, deduplication, progress, upload and errors. Selection here stores File objects locally and never uploads them."}}}},r={parameters:{docs:{description:{story:"This preview isolates the shared file-selection parts. For the actual composed application appearance, open <a href='./?path=/docs/patterns-ai-scoped-composer--docs' target='_top'>Existing application composer and attachments</a>. That example renders the production host and its real nested components; these primitive defaults are retained here."}}},play:async({canvasElement:t})=>{const i=d(t),a=t.querySelector("input[type=file]");if(!a)throw new Error("Expected actual file input");await h.upload(a,new File(["local"],"recipe.txt",{type:"text/plain"})),await l(i.getByLabelText("Selected files")).toHaveTextContent("recipe.txt"),await h.click(i.getByRole("button",{name:"Clear local files"})),await l(i.getByLabelText("Selected files")).toHaveTextContent("No files selected")}},n={args:{multiple:!1}},s={args:{accept:"image/*"}},p={args:{disabled:!0},play:async({canvasElement:t})=>{await l(d(t).getByRole("button",{name:"Select local files"})).toBeDisabled()}},b=m.component,o={name:"Existing application",parameters:{...m.parameters,controls:{include:[]},docs:{story:{inline:!1,height:640},description:{story:"The Existing application attachment/composer composition. File selection and document/reference actions keep their real shared implementations."}}},render:()=>e.jsx(f,{value:"existing",children:e.jsx(b,{...m.args})}),play:async({canvasElement:t})=>{await l(await d(t).findByRole("textbox")).toBeVisible()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
