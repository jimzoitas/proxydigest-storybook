import{j as e,r as x,ax as f}from"./iframe-DtSphGVc.js";import m from"./ScopedComposer.stories-CYKa_lNx.js";import{a as y,F as E,b as w}from"./file-upload-DLZInfkA.js";import{B as u}from"./button-fZ8R-AvC.js";import"./preload-helper-PPVm8Dsz.js";import"./ChatInput-BXfXe1TA.js";import"./AIComposer-C4vLsv_b.js";import"./sheet-XDjP6Zxs.js";import"./overlay-dialog-C1iZUqKV.js";import"./use-mobile-1tRm5BE4.js";import"./message-square-Ch9vIuZD.js";import"./chevron-right-BQGQi5Mt.js";import"./layers-DWDYP9TM.js";import"./prompt-input-Ppo2LqLj.js";import"./textarea-BpsJnVJj.js";import"./composed-typography-C2xltl5H.js";import"./arrow-up-right-6z7sDYWT.js";import"./sparkles-CQT1l3Kh.js";import"./square-BJ5BMcfW.js";import"./loader-circle-CKvt71yS.js";import"./arrow-up-4Y74wRAZ.js";import"./book-open-CX5GgdvW.js";import"./book-DZpU9TdD.js";import"./plus-B8P7xvWe.js";import"./ChatInputWithAttachment-BlBcKGLm.js";import"./TiptapPromptInputTextarea-CqLyHAoy.js";import"./index-tNC2NjUP.js";import"./index-BoWiSGFL.js";import"./index.module-DhLSCc3a.js";import"./use-paginated-api-CETwpK4W.js";import"./request-BGgcyMbJ.js";import"./trackPosthogEvent-CIJM7kpD.js";import"./jsonApiHandler-CZOkjcJ4.js";import"./SearchByConfig-mLaapiok.js";import"./apiUrl-BfsqMGkV.js";import"./FormulaMentionText-BkBfXY4I.js";import"./FormulaMentionInlineChip-tcdvj9Cf.js";import"./dialog-BC8ikXUj.js";import"./badge-DMHfI2ir.js";import"./accordion-DVah6sD4.js";import"./accordion-DNPPG7Rv.js";import"./useCollapsiblePanel-DXBRTza6.js";import"./skeleton-DVv_kbQS.js";import"./use-api-BdUxMEe8.js";import"./package-x-6lm1OMOy.js";import"./ChatUploadConflictDialog-Sz-8OQfs.js";import"./acceptedFileTypes-BiiB-6uY.js";import"./use-ai-assistant-helpers-C3pWSuIW.js";import"./aiAssistant.selectors-Ds7J7NY4.js";import"./sliders-horizontal-BwtY0hj6.js";import"./corner-down-right-cJFuF42Q.js";import"./globe-BAnkm5Dz.js";import"./file-IN3d2ymw.js";import"./image-jAJeSdNJ.js";import"./file-spreadsheet-DP-fmsHI.js";import"./presentation-KNte3Apo.js";import"./file-text-Cb9p1QMF.js";import"./featureFlags-R30pJjMx.js";import"./use-current-module-C0zEWomG.js";import"./use-route-formula-DVjJKrS4.js";import"./use-permissions-yp2pm-lK.js";import"./Indicator-Bp04mC6S.js";const{expect:l,userEvent:h,within:d}=__STORYBOOK_MODULE_TEST__;function v(t){const[i,a]=x.useState([]);return e.jsxs("div",{className:"pf-story-file-upload-preview",children:[e.jsxs(y,{...t,onFilesAdded:c=>a(g=>[...g,...c]),children:[e.jsx(E,{asChild:!0,children:e.jsx(u,{children:"Select local files"})}),e.jsx(w,{children:e.jsx("p",{children:"Drop files to attach locally"})})]}),e.jsx("output",{"aria-label":"Selected files",children:i.length?i.map(c=>c.name).join(", "):"No files selected"}),e.jsx(u,{variant:"outline",onClick:()=>a([]),children:"Clear local files"})]})}const ke={title:"Components/ProxyAI/File Attachment",id:"components-ai-conversation-file-attachment",component:v,tags:["autodocs"],args:{multiple:!0,accept:".txt,.pdf",disabled:!1},argTypes:{multiple:{control:"boolean"},accept:{control:"text"},disabled:{control:"boolean"}},parameters:{docs:{story:{inline:!1,height:"260px"},description:{component:"FileUpload accepts onFilesAdded(File[]), multiple, accept, disabled and children. FileUploadTrigger opens its hidden native input; asChild requires an interactive child. FileUploadContent is a page-wide overlay for real file drags only; internal navigation, text, and link drags remain with their own targets. This story is isolated in an iframe because the real component attaches window drag handlers; multiple instances must not compete on the same page. It ignores drops inside role=dialog. accept is a picker hint, not validation for dragged files. Host code owns file type/size checks, deduplication, progress, upload and errors. Selection here stores File objects locally and never uploads them."}}}},r={parameters:{docs:{description:{story:"This preview isolates the shared file-selection parts. For the actual composed application appearance, open <a href='./?path=/docs/patterns-ai-scoped-composer--docs' target='_top'>Existing application composer and attachments</a>. That example renders the production host and its real nested components; these primitive defaults are retained here."}}},play:async({canvasElement:t})=>{const i=d(t),a=t.querySelector("input[type=file]");if(!a)throw new Error("Expected actual file input");await h.upload(a,new File(["local"],"recipe.txt",{type:"text/plain"})),await l(i.getByLabelText("Selected files")).toHaveTextContent("recipe.txt"),await h.click(i.getByRole("button",{name:"Clear local files"})),await l(i.getByLabelText("Selected files")).toHaveTextContent("No files selected")}},n={args:{multiple:!1}},s={args:{accept:"image/*"}},p={args:{disabled:!0},play:async({canvasElement:t})=>{await l(d(t).getByRole("button",{name:"Select local files"})).toBeDisabled()}},b=m.component,o={name:"Existing application",parameters:{...m.parameters,controls:{include:[]},docs:{story:{inline:!1,height:640},description:{story:"The Existing application attachment/composer composition. File selection and document/reference actions keep their real shared implementations."}}},render:()=>e.jsx(f,{value:"existing",children:e.jsx(b,{...m.args})}),play:async({canvasElement:t})=>{await l(await d(t).findByRole("textbox")).toBeVisible()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
