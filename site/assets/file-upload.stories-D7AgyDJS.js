import{j as e,r as x,ax as f}from"./iframe-Dl1lDpzy.js";import m from"./ScopedComposer.stories-DRrj-u4L.js";import{a as y,F as E,b as w}from"./file-upload-DXL6MHYm.js";import{B as u}from"./button-BSELBa7P.js";import"./preload-helper-PPVm8Dsz.js";import"./ChatInput-DH5PGLHl.js";import"./AIComposer-DOSqBxNu.js";import"./sheet-BXvHeCVK.js";import"./overlay-dialog-BFwsuOBu.js";import"./use-mobile-9rIIVi9O.js";import"./message-square-B11qfzk-.js";import"./chevron-right-BoGOSJYF.js";import"./layers-BthGqzMB.js";import"./prompt-input-DT6yLGch.js";import"./textarea-rhsJmV8-.js";import"./composed-typography-BakEe9F7.js";import"./arrow-up-right-D7ECQk3z.js";import"./sparkles-CxIusHsX.js";import"./square-CyUSMXHH.js";import"./loader-circle-Nde9cJwr.js";import"./arrow-up-Bt_x70qJ.js";import"./book-open-BhWX7se3.js";import"./book-DPlGsCzF.js";import"./plus-DHbYhL9E.js";import"./ChatInputWithAttachment-B1GSo9hv.js";import"./TiptapPromptInputTextarea-DsXajhbi.js";import"./index-C0FqXvCU.js";import"./index-uzqOg08j.js";import"./index.module-CdUWkv7M.js";import"./use-paginated-api-c6Wt70I-.js";import"./request-DDKV_C2H.js";import"./trackPosthogEvent-D6UqhNws.js";import"./jsonApiHandler-C0lzjZUC.js";import"./SearchByConfig-CgyE-QPn.js";import"./apiUrl-BfsqMGkV.js";import"./FormulaMentionText-BDoUyun6.js";import"./FormulaMentionInlineChip-CAsoxkaB.js";import"./dialog-Bc3pQdT_.js";import"./badge-C_gh9Fxq.js";import"./accordion-Xj1014La.js";import"./accordion-DObkRNFr.js";import"./useCollapsiblePanel-B_jgOLxt.js";import"./skeleton-Bv6B6lMS.js";import"./use-api-r7lGeUwD.js";import"./package-x-2EqatsH3.js";import"./ChatUploadConflictDialog-Dh3YSuSz.js";import"./acceptedFileTypes-BiiB-6uY.js";import"./use-ai-assistant-helpers-Db1eMsV9.js";import"./aiAssistant.selectors-Th96TdA2.js";import"./sliders-horizontal-dR8pT1Is.js";import"./corner-down-right-Cmrkxtkx.js";import"./globe-vJ_Zbxdi.js";import"./file-B55SX_8J.js";import"./image-C-QqJ3I6.js";import"./file-spreadsheet-Bx-kTHzq.js";import"./presentation-9_gfA1Br.js";import"./file-text-CUeLzS-r.js";import"./featureFlags-R30pJjMx.js";import"./use-current-module-DaOuEhve.js";import"./use-route-formula-Cc2zcOMi.js";import"./use-permissions-Dn-YEyIP.js";import"./Indicator-B4a0lBmn.js";const{expect:l,userEvent:h,within:d}=__STORYBOOK_MODULE_TEST__;function v(t){const[i,a]=x.useState([]);return e.jsxs("div",{className:"pf-story-file-upload-preview",children:[e.jsxs(y,{...t,onFilesAdded:c=>a(g=>[...g,...c]),children:[e.jsx(E,{asChild:!0,children:e.jsx(u,{children:"Select local files"})}),e.jsx(w,{children:e.jsx("p",{children:"Drop files to attach locally"})})]}),e.jsx("output",{"aria-label":"Selected files",children:i.length?i.map(c=>c.name).join(", "):"No files selected"}),e.jsx(u,{variant:"outline",onClick:()=>a([]),children:"Clear local files"})]})}const ke={title:"Components/ProxyAI/File Attachment",id:"components-ai-conversation-file-attachment",component:v,tags:["autodocs"],args:{multiple:!0,accept:".txt,.pdf",disabled:!1},argTypes:{multiple:{control:"boolean"},accept:{control:"text"},disabled:{control:"boolean"}},parameters:{docs:{story:{inline:!1,height:"260px"},description:{component:"FileUpload accepts onFilesAdded(File[]), multiple, accept, disabled and children. FileUploadTrigger opens its hidden native input; asChild requires an interactive child. FileUploadContent is a page-wide overlay for real file drags only; internal navigation, text, and link drags remain with their own targets. This story is isolated in an iframe because the real component attaches window drag handlers; multiple instances must not compete on the same page. It ignores drops inside role=dialog. accept is a picker hint, not validation for dragged files. Host code owns file type/size checks, deduplication, progress, upload and errors. Selection here stores File objects locally and never uploads them."}}}},r={parameters:{docs:{description:{story:"This preview isolates the shared file-selection parts. For the actual composed application appearance, open <a href='./?path=/docs/patterns-ai-scoped-composer--docs' target='_top'>Existing application composer and attachments</a>. That example renders the production host and its real nested components; these primitive defaults are retained here."}}},play:async({canvasElement:t})=>{const i=d(t),a=t.querySelector("input[type=file]");if(!a)throw new Error("Expected actual file input");await h.upload(a,new File(["local"],"recipe.txt",{type:"text/plain"})),await l(i.getByLabelText("Selected files")).toHaveTextContent("recipe.txt"),await h.click(i.getByRole("button",{name:"Clear local files"})),await l(i.getByLabelText("Selected files")).toHaveTextContent("No files selected")}},n={args:{multiple:!1}},s={args:{accept:"image/*"}},p={args:{disabled:!0},play:async({canvasElement:t})=>{await l(d(t).getByRole("button",{name:"Select local files"})).toBeDisabled()}},b=m.component,o={name:"Existing application",parameters:{...m.parameters,controls:{include:[]},docs:{story:{inline:!1,height:640},description:{story:"The Existing application attachment/composer composition. File selection and document/reference actions keep their real shared implementations."}}},render:()=>e.jsx(f,{value:"existing",children:e.jsx(b,{...m.args})}),play:async({canvasElement:t})=>{await l(await d(t).findByRole("textbox")).toBeVisible()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
